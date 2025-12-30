import { Express, Request, Response } from "express";
import { OAuth2Client } from "google-auth-library";
import crypto from "crypto";
import { storage } from "../storage";
import { UserRole } from "@shared/schema";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.SESSION_SECRET || "dev-secret-change-me";
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;

const stateStore = new Map<string, { createdAt: number; redirectTo?: string }>();

setInterval(() => {
  const now = Date.now();
  for (const [state, data] of stateStore.entries()) {
    if (now - data.createdAt > 10 * 60 * 1000) {
      stateStore.delete(state);
    }
  }
}, 60 * 1000);

function getRedirectUri(req: Request): string {
  const protocol = req.headers["x-forwarded-proto"] || req.protocol;
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  return `${protocol}://${host}/api/auth/google/callback`;
}

function generateJWT(user: { id: number; email: string; role: string; displayName: string | null }) {
  return jwt.sign(
    { userId: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
}

export function registerGoogleAuthRoutes(app: Express) {
  app.get("/api/auth/google/login", (req: Request, res: Response) => {
    if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET) {
      return res.status(500).json({ 
        message: "Google OAuth is not configured. Please set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET." 
      });
    }

    const redirectUri = getRedirectUri(req);
    const oauth2Client = new OAuth2Client(GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, redirectUri);

    const state = crypto.randomBytes(32).toString("hex");
    stateStore.set(state, { 
      createdAt: Date.now(),
      redirectTo: req.query.redirect as string || undefined
    });

    const authUrl = oauth2Client.generateAuthUrl({
      access_type: "offline",
      scope: ["openid", "email", "profile"],
      state,
      prompt: "select_account",
    });

    res.redirect(authUrl);
  });

  app.get("/api/auth/google/callback", async (req: Request, res: Response) => {
    const { code, state, error } = req.query;

    if (error) {
      console.error("Google OAuth error:", error);
      return res.redirect("/login?error=oauth_denied");
    }

    if (!code || !state || typeof code !== "string" || typeof state !== "string") {
      return res.redirect("/login?error=invalid_callback");
    }

    const storedState = stateStore.get(state);
    if (!storedState) {
      return res.redirect("/login?error=invalid_state");
    }
    stateStore.delete(state);

    if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET) {
      return res.redirect("/login?error=oauth_not_configured");
    }

    try {
      const redirectUri = getRedirectUri(req);
      const oauth2Client = new OAuth2Client(GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, redirectUri);

      const { tokens } = await oauth2Client.getToken(code);
      oauth2Client.setCredentials(tokens);

      const ticket = await oauth2Client.verifyIdToken({
        idToken: tokens.id_token!,
        audience: GOOGLE_CLIENT_ID,
      });

      const payload = ticket.getPayload();
      if (!payload || !payload.email) {
        return res.redirect("/login?error=no_email");
      }

      const { email, name, picture, sub: googleId } = payload;

      let oauthUser = await storage.getOAuthUserByProviderId("google", googleId);
      
      if (!oauthUser) {
        oauthUser = await storage.createOAuthUser({
          provider: "google",
          providerId: googleId,
          email,
          displayName: name || null,
          avatarUrl: picture || null,
        });
      }

      let user = await storage.getUserByEmail(email);
      
      if (!user) {
        const randomPassword = crypto.randomBytes(32).toString("hex");
        const bcrypt = await import("bcrypt");
        const hashedPassword = await bcrypt.hash(randomPassword, 12);
        
        user = await storage.createUser({
          email,
          password: hashedPassword,
          displayName: name || email.split("@")[0],
          role: UserRole.CLIENT,
          status: "active",
        });
      }

      const token = generateJWT(user);

      res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      const ADMIN_ROLES = ["super_admin", "director", "finance_admin", "operations_admin", "support_admin", "technical_admin", "staff"];
      const redirectTo = storedState.redirectTo || (ADMIN_ROLES.includes(user.role) ? "/admin" : "/dashboard");
      
      res.redirect(redirectTo);
    } catch (error) {
      console.error("Google OAuth callback error:", error);
      res.redirect("/login?error=oauth_failed");
    }
  });

  app.get("/api/oauth/login", (req: Request, res: Response) => {
    res.redirect("/api/auth/google/login" + (req.query.redirect ? `?redirect=${req.query.redirect}` : ""));
  });
}

import { Resend } from "resend";
import { db } from "./db";
import { emailLogs, otpCodes, type InsertEmailLog, type InsertOtpCode } from "@shared/schema";
import { eq, and, gt, isNull, desc } from "drizzle-orm";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

// Use Resend's default test sender for unverified domains, or custom domain if verified
const FROM_EMAIL = process.env.FROM_EMAIL || "Asia Grace <onboarding@resend.dev>";

function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export type EmailTemplateType = 
  | "otp_signup"
  | "otp_signin"
  | "welcome"
  | "signin_notification"
  | "service_purchase"
  | "password_reset";

interface EmailOptions {
  to: string;
  subject: string;
  templateType: EmailTemplateType;
  html: string;
  data: Record<string, any>;
}

function getOtpEmailHtml(code: string, type: "signup" | "signin"): string {
  const action = type === "signup" ? "complete your registration" : "sign in to your account";
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f4f7;">
      <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
        <div style="background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
          <div style="padding: 40px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0 0 10px 0; font-size: 28px; font-weight: 700;">Asia Grace Limited</h1>
            <p style="color: #94a3b8; margin: 0; font-size: 14px;">Enterprise AI Solutions</p>
          </div>
          <div style="background: #ffffff; padding: 40px;">
            <h2 style="color: #1e293b; margin: 0 0 20px 0; font-size: 22px;">Your Verification Code</h2>
            <p style="color: #64748b; margin: 0 0 30px 0; font-size: 16px; line-height: 1.6;">
              Use the code below to ${action}. This code will expire in 10 minutes.
            </p>
            <div style="background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); border-radius: 12px; padding: 30px; text-align: center; margin: 0 0 30px 0;">
              <span style="font-size: 36px; font-weight: 700; color: #ffffff; letter-spacing: 8px;">${code}</span>
            </div>
            <p style="color: #94a3b8; margin: 0; font-size: 14px; text-align: center;">
              If you didn't request this code, you can safely ignore this email.
            </p>
          </div>
          <div style="padding: 20px 40px; text-align: center; background: #f8fafc;">
            <p style="color: #94a3b8; margin: 0; font-size: 12px;">
              Asia Grace Limited - Hong Kong
            </p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
}

function getWelcomeEmailHtml(displayName: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f4f7;">
      <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
        <div style="background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
          <div style="padding: 40px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0 0 10px 0; font-size: 28px; font-weight: 700;">Welcome to Asia Grace!</h1>
            <p style="color: #94a3b8; margin: 0; font-size: 14px;">Your AI journey begins now</p>
          </div>
          <div style="background: #ffffff; padding: 40px;">
            <h2 style="color: #1e293b; margin: 0 0 20px 0; font-size: 22px;">Hi ${displayName}!</h2>
            <p style="color: #64748b; margin: 0 0 20px 0; font-size: 16px; line-height: 1.6;">
              Thank you for joining Asia Grace Limited. We're excited to have you on board!
            </p>
            <p style="color: #64748b; margin: 0 0 30px 0; font-size: 16px; line-height: 1.6;">
              You now have access to our AI-powered platform, including:
            </p>
            <ul style="color: #64748b; margin: 0 0 30px 0; font-size: 16px; line-height: 1.8; padding-left: 20px;">
              <li>Quant Systems Architect AI Assistant</li>
              <li>Real-time market data and analytics</li>
              <li>API key management</li>
              <li>Enterprise-grade security</li>
            </ul>
            <a href="https://asiagrace.com/dashboard" style="display: inline-block; background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); color: #ffffff; text-decoration: none; padding: 14px 30px; border-radius: 8px; font-weight: 600; font-size: 16px;">
              Go to Dashboard
            </a>
          </div>
          <div style="padding: 20px 40px; text-align: center; background: #f8fafc;">
            <p style="color: #94a3b8; margin: 0; font-size: 12px;">
              Asia Grace Limited - Hong Kong
            </p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
}

function getSigninNotificationHtml(displayName: string, ipAddress: string, timestamp: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f4f7;">
      <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
        <div style="background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
          <div style="padding: 40px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0 0 10px 0; font-size: 28px; font-weight: 700;">Security Alert</h1>
            <p style="color: #94a3b8; margin: 0; font-size: 14px;">New sign-in detected</p>
          </div>
          <div style="background: #ffffff; padding: 40px;">
            <h2 style="color: #1e293b; margin: 0 0 20px 0; font-size: 22px;">Hi ${displayName},</h2>
            <p style="color: #64748b; margin: 0 0 20px 0; font-size: 16px; line-height: 1.6;">
              We detected a new sign-in to your Asia Grace account.
            </p>
            <div style="background: #f8fafc; border-radius: 8px; padding: 20px; margin: 0 0 20px 0;">
              <p style="color: #64748b; margin: 0 0 10px 0; font-size: 14px;"><strong>Time:</strong> ${timestamp}</p>
              <p style="color: #64748b; margin: 0; font-size: 14px;"><strong>IP Address:</strong> ${ipAddress}</p>
            </div>
            <p style="color: #94a3b8; margin: 0; font-size: 14px;">
              If this was you, no action is needed. If you didn't sign in, please secure your account immediately.
            </p>
          </div>
          <div style="padding: 20px 40px; text-align: center; background: #f8fafc;">
            <p style="color: #94a3b8; margin: 0; font-size: 12px;">
              Asia Grace Limited - Hong Kong
            </p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
}

function getPurchaseConfirmationHtml(displayName: string, serviceName: string, amount: number): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f4f7;">
      <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
        <div style="background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
          <div style="padding: 40px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0 0 10px 0; font-size: 28px; font-weight: 700;">Subscription Confirmed</h1>
            <p style="color: #94a3b8; margin: 0; font-size: 14px;">Thank you for your purchase</p>
          </div>
          <div style="background: #ffffff; padding: 40px;">
            <h2 style="color: #1e293b; margin: 0 0 20px 0; font-size: 22px;">Hi ${displayName},</h2>
            <p style="color: #64748b; margin: 0 0 30px 0; font-size: 16px; line-height: 1.6;">
              Your subscription has been successfully activated!
            </p>
            <div style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); border-radius: 12px; padding: 30px; margin: 0 0 30px 0;">
              <p style="color: rgba(255,255,255,0.8); margin: 0 0 10px 0; font-size: 14px;">SERVICE</p>
              <p style="color: #ffffff; margin: 0 0 20px 0; font-size: 24px; font-weight: 700;">${serviceName}</p>
              <p style="color: rgba(255,255,255,0.8); margin: 0 0 5px 0; font-size: 14px;">AMOUNT</p>
              <p style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 700;">$${amount.toFixed(2)}/mo</p>
            </div>
            <a href="https://asiagrace.com/dashboard" style="display: inline-block; background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); color: #ffffff; text-decoration: none; padding: 14px 30px; border-radius: 8px; font-weight: 600; font-size: 16px;">
              Access Your Dashboard
            </a>
          </div>
          <div style="padding: 20px 40px; text-align: center; background: #f8fafc;">
            <p style="color: #94a3b8; margin: 0; font-size: 12px;">
              Asia Grace Limited - Hong Kong
            </p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
}

export async function sendEmail(options: EmailOptions): Promise<boolean> {
  try {
    if (!resend) {
      console.log(`[Email] RESEND_API_KEY not set. Email would be sent to ${options.to}: ${options.subject}`);
      console.log(`[Email] Template: ${options.templateType}, Data:`, options.data);
      
      await db.insert(emailLogs).values({
        toEmail: options.to,
        subject: options.subject,
        templateType: options.templateType,
        status: "simulated",
        metadata: options.data,
      });
      
      return true;
    }

    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [options.to],
      subject: options.subject,
      html: options.html,
    });

    if (error) {
      console.error(`[Email] Failed to send ${options.templateType} to ${options.to}:`, error);
      
      await db.insert(emailLogs).values({
        toEmail: options.to,
        subject: options.subject,
        templateType: options.templateType,
        status: "failed",
        errorMessage: error.message,
        metadata: options.data,
      });
      
      return false;
    }

    console.log(`[Email] Sent ${options.templateType} to ${options.to}, ID: ${data?.id}`);
    
    await db.insert(emailLogs).values({
      toEmail: options.to,
      subject: options.subject,
      templateType: options.templateType,
      status: "sent",
      metadata: { ...options.data, resendId: data?.id },
    });

    return true;
  } catch (error) {
    console.error(`[Email] Error sending ${options.templateType} to ${options.to}:`, error);
    
    await db.insert(emailLogs).values({
      toEmail: options.to,
      subject: options.subject,
      templateType: options.templateType,
      status: "failed",
      errorMessage: error instanceof Error ? error.message : "Unknown error",
      metadata: options.data,
    });
    
    return false;
  }
}

export async function createOTP(email: string, type: "signup" | "signin"): Promise<string> {
  await db.delete(otpCodes)
    .where(and(eq(otpCodes.email, email), eq(otpCodes.type, type)));
  
  const code = generateOTP();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
  
  await db.insert(otpCodes).values({
    email,
    code,
    type,
    attempts: 0,
    expiresAt,
  });
  
  const html = getOtpEmailHtml(code, type);
  
  await sendEmail({
    to: email,
    subject: type === "signup" ? "Verify Your Email - Asia Grace Limited" : "Sign-In Verification Code - Asia Grace",
    templateType: type === "signup" ? "otp_signup" : "otp_signin",
    html,
    data: { code, expiresIn: "10 minutes" },
  });
  
  return code;
}

export async function verifyOTP(email: string, code: string, type: "signup" | "signin"): Promise<{ valid: boolean; message: string }> {
  const [otpRecord] = await db.select()
    .from(otpCodes)
    .where(
      and(
        eq(otpCodes.email, email),
        eq(otpCodes.type, type),
        isNull(otpCodes.usedAt),
        gt(otpCodes.expiresAt, new Date())
      )
    )
    .orderBy(desc(otpCodes.createdAt))
    .limit(1);
  
  if (!otpRecord) {
    return { valid: false, message: "OTP expired or not found. Please request a new code." };
  }
  
  if ((otpRecord.attempts || 0) >= 5) {
    return { valid: false, message: "Too many failed attempts. Please request a new code." };
  }
  
  if (otpRecord.code !== code) {
    await db.update(otpCodes)
      .set({ attempts: (otpRecord.attempts || 0) + 1 })
      .where(eq(otpCodes.id, otpRecord.id));
    
    return { valid: false, message: "Invalid OTP code. Please try again." };
  }
  
  await db.update(otpCodes)
    .set({ usedAt: new Date() })
    .where(eq(otpCodes.id, otpRecord.id));
  
  return { valid: true, message: "OTP verified successfully." };
}

export async function sendWelcomeEmail(email: string, displayName: string): Promise<void> {
  const html = getWelcomeEmailHtml(displayName);
  
  await sendEmail({
    to: email,
    subject: "Welcome to Asia Grace Limited",
    templateType: "welcome",
    html,
    data: { displayName },
  });
}

export async function sendSigninNotification(email: string, displayName: string, ipAddress?: string): Promise<void> {
  const timestamp = new Date().toLocaleString("en-US", { 
    dateStyle: "full", 
    timeStyle: "short" 
  });
  
  const html = getSigninNotificationHtml(displayName, ipAddress || "Unknown", timestamp);
  
  await sendEmail({
    to: email,
    subject: "New Sign-In to Your Account - Asia Grace",
    templateType: "signin_notification",
    html,
    data: { 
      displayName, 
      ipAddress: ipAddress || "Unknown",
      timestamp,
    },
  });
}

export async function sendPurchaseConfirmation(
  email: string, 
  displayName: string, 
  serviceName: string, 
  amount: number
): Promise<void> {
  const html = getPurchaseConfirmationHtml(displayName, serviceName, amount);
  
  await sendEmail({
    to: email,
    subject: `Subscription Confirmed: ${serviceName} - Asia Grace`,
    templateType: "service_purchase",
    html,
    data: { 
      displayName, 
      serviceName, 
      amount,
      currency: "USD",
      timestamp: new Date().toISOString(),
    },
  });
}

function getAccountSetupEmailHtml(displayName: string, role: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f4f7;">
      <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
        <div style="background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
          <div style="padding: 40px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0 0 10px 0; font-size: 28px; font-weight: 700;">Asia Grace Limited</h1>
            <p style="color: #94a3b8; margin: 0; font-size: 14px;">Your Account Has Been Created</p>
          </div>
          <div style="background: #ffffff; padding: 40px;">
            <h2 style="color: #1e293b; margin: 0 0 20px 0; font-size: 22px;">Welcome, ${displayName}!</h2>
            <p style="color: #64748b; margin: 0 0 20px 0; font-size: 16px; line-height: 1.6;">
              An administrator has created an account for you at Asia Grace Limited with the role of <strong>${role}</strong>.
            </p>
            <p style="color: #64748b; margin: 0 0 30px 0; font-size: 16px; line-height: 1.6;">
              Please contact your administrator to receive your login credentials securely.
            </p>
            <div style="background: #f8fafc; border-radius: 8px; padding: 20px; margin: 0 0 30px 0;">
              <p style="color: #64748b; margin: 0; font-size: 14px;">
                <strong>Important:</strong> For security, passwords are never sent via email. Your administrator will provide your credentials through a secure channel.
              </p>
            </div>
            <a href="https://asiagrace.com/login" style="display: inline-block; background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); color: #ffffff; text-decoration: none; padding: 14px 30px; border-radius: 8px; font-weight: 600; font-size: 16px;">
              Go to Login
            </a>
          </div>
          <div style="padding: 20px 40px; text-align: center; background: #f8fafc;">
            <p style="color: #94a3b8; margin: 0; font-size: 12px;">
              Asia Grace Limited - Hong Kong
            </p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
}

export async function sendAccountSetupEmail(email: string, displayName: string, role: string): Promise<void> {
  const formattedRole = role.split("_").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
  const html = getAccountSetupEmailHtml(displayName, formattedRole);
  
  await sendEmail({
    to: email,
    subject: "Your Asia Grace Account Has Been Created",
    templateType: "welcome",
    html,
    data: { displayName, role: formattedRole },
  });
}

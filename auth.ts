import { sql } from "drizzle-orm";
import { index, jsonb, pgTable, timestamp, varchar } from "drizzle-orm/pg-core";

// Session storage table for OAuth sessions.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const oauthSessions = pgTable(
  "oauth_sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_oauth_session_expire").on(table.expire)]
);

// OAuth user storage table for social logins (Google, GitHub, etc).
// Links to main users table via email
export const oauthUsers = pgTable("oauth_users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  linkedUserId: varchar("linked_user_id"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UpsertOAuthUser = typeof oauthUsers.$inferInsert;
export type OAuthUser = typeof oauthUsers.$inferSelect;

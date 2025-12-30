import { sql, relations } from "drizzle-orm";
import { pgTable, text, varchar, integer, serial, timestamp, boolean, jsonb, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// User roles enum - expanded for enterprise RBAC
export const UserRole = {
  SUPER_ADMIN: "super_admin",
  DIRECTOR: "director",
  FINANCE_ADMIN: "finance_admin",
  OPERATIONS_ADMIN: "operations_admin",
  SUPPORT_ADMIN: "support_admin",
  TECHNICAL_ADMIN: "technical_admin",
  STAFF: "staff",
  CLIENT: "client",
} as const;
export type UserRoleType = typeof UserRole[keyof typeof UserRole];

// Admin roles (all roles except client)
export const AdminRoles = [
  UserRole.SUPER_ADMIN,
  UserRole.DIRECTOR,
  UserRole.FINANCE_ADMIN,
  UserRole.OPERATIONS_ADMIN,
  UserRole.SUPPORT_ADMIN,
  UserRole.TECHNICAL_ADMIN,
  UserRole.STAFF,
] as const;

// User status enum
export const UserStatus = {
  ACTIVE: "active",
  INACTIVE: "inactive",
  SUSPENDED: "suspended",
} as const;
export type UserStatusType = typeof UserStatus[keyof typeof UserStatus];

// ============= USERS =============
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  displayName: text("display_name").notNull(),
  role: text("role").notNull().default(UserRole.CLIENT),
  status: text("status").notNull().default(UserStatus.ACTIVE),
  avatarUrl: text("avatar_url"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  lastLoginAt: timestamp("last_login_at"),
});

export const usersRelations = relations(users, ({ many }) => ({
  apiKeys: many(apiKeys),
  documents: many(documents),
  usageEvents: many(usageEvents),
  subscriptions: many(subscriptions),
  serviceRequests: many(serviceRequests),
  brokerConfigs: many(brokerConfigs),
}));

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  lastLoginAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// ============= API KEYS =============
export const apiKeys = pgTable("api_keys", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  keyHash: text("key_hash").notNull(),
  label: text("label").notNull(),
  prefix: text("prefix").notNull(),
  status: text("status").notNull().default("active"),
  lastUsedAt: timestamp("last_used_at"),
  expiresAt: timestamp("expires_at"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const apiKeysRelations = relations(apiKeys, ({ one }) => ({
  user: one(users, { fields: [apiKeys.userId], references: [users.id] }),
}));

export const insertApiKeySchema = createInsertSchema(apiKeys).omit({
  id: true,
  createdAt: true,
  lastUsedAt: true,
});

export type InsertApiKey = z.infer<typeof insertApiKeySchema>;
export type ApiKey = typeof apiKeys.$inferSelect;

// ============= USAGE EVENTS =============
export const usageEvents = pgTable("usage_events", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  apiKeyId: varchar("api_key_id").references(() => apiKeys.id, { onDelete: "set null" }),
  eventType: text("event_type").notNull(),
  tokensIn: integer("tokens_in").default(0),
  tokensOut: integer("tokens_out").default(0),
  costUsd: real("cost_usd").default(0),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const usageEventsRelations = relations(usageEvents, ({ one }) => ({
  user: one(users, { fields: [usageEvents.userId], references: [users.id] }),
  apiKey: one(apiKeys, { fields: [usageEvents.apiKeyId], references: [apiKeys.id] }),
}));

export const insertUsageEventSchema = createInsertSchema(usageEvents).omit({
  id: true,
  createdAt: true,
});

export type InsertUsageEvent = z.infer<typeof insertUsageEventSchema>;
export type UsageEvent = typeof usageEvents.$inferSelect;

// ============= FEATURE TOGGLES =============
export const featureToggles = pgTable("feature_toggles", {
  id: serial("id").primaryKey(),
  key: text("key").notNull().unique(),
  description: text("description"),
  isEnabled: boolean("is_enabled").notNull().default(false),
  audience: jsonb("audience"),
  updatedBy: varchar("updated_by").references(() => users.id),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const insertFeatureToggleSchema = createInsertSchema(featureToggles).omit({
  id: true,
  updatedAt: true,
});

export type InsertFeatureToggle = z.infer<typeof insertFeatureToggleSchema>;
export type FeatureToggle = typeof featureToggles.$inferSelect;

// ============= DOCUMENTS =============
export const documents = pgTable("documents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  ownerId: varchar("owner_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  sourceFilename: text("source_filename").notNull(),
  status: text("status").notNull().default("processing"),
  chunkCount: integer("chunk_count").default(0),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const documentsRelations = relations(documents, ({ one, many }) => ({
  owner: one(users, { fields: [documents.ownerId], references: [users.id] }),
  chunks: many(documentChunks),
}));

export const insertDocumentSchema = createInsertSchema(documents).omit({
  id: true,
  createdAt: true,
  chunkCount: true,
});

export type InsertDocument = z.infer<typeof insertDocumentSchema>;
export type Document = typeof documents.$inferSelect;

// ============= DOCUMENT CHUNKS =============
export const documentChunks = pgTable("document_chunks", {
  id: serial("id").primaryKey(),
  documentId: varchar("document_id").notNull().references(() => documents.id, { onDelete: "cascade" }),
  chunkIndex: integer("chunk_index").notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const documentChunksRelations = relations(documentChunks, ({ one }) => ({
  document: one(documents, { fields: [documentChunks.documentId], references: [documents.id] }),
}));

export const insertDocumentChunkSchema = createInsertSchema(documentChunks).omit({
  id: true,
  createdAt: true,
});

export type InsertDocumentChunk = z.infer<typeof insertDocumentChunkSchema>;
export type DocumentChunk = typeof documentChunks.$inferSelect;

// ============= REQUEST LOGS =============
export const requestLogs = pgTable("request_logs", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id, { onDelete: "set null" }),
  apiKeyId: varchar("api_key_id").references(() => apiKeys.id, { onDelete: "set null" }),
  route: text("route").notNull(),
  method: text("method").notNull(),
  statusCode: integer("status_code"),
  latencyMs: integer("latency_ms"),
  errorStack: text("error_stack"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const insertRequestLogSchema = createInsertSchema(requestLogs).omit({
  id: true,
  createdAt: true,
});

export type InsertRequestLog = z.infer<typeof insertRequestLogSchema>;
export type RequestLog = typeof requestLogs.$inferSelect;

// ============= CONVERSATIONS (AI Chat) =============
export const conversations = pgTable("conversations", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const conversationsRelations = relations(conversations, ({ one, many }) => ({
  user: one(users, { fields: [conversations.userId], references: [users.id] }),
  messages: many(messages),
}));

export const insertConversationSchema = createInsertSchema(conversations).omit({
  id: true,
  createdAt: true,
});

export type InsertConversation = z.infer<typeof insertConversationSchema>;
export type Conversation = typeof conversations.$inferSelect;

// ============= MESSAGES =============
export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  conversationId: integer("conversation_id").notNull().references(() => conversations.id, { onDelete: "cascade" }),
  role: text("role").notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const messagesRelations = relations(messages, ({ one }) => ({
  conversation: one(conversations, { fields: [messages.conversationId], references: [conversations.id] }),
}));

export const insertMessageSchema = createInsertSchema(messages).omit({
  id: true,
  createdAt: true,
});

export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type Message = typeof messages.$inferSelect;

// ============= SESSIONS =============
export const sessions = pgTable("sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  refreshTokenHash: text("refresh_token_hash").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const sessionsRelations = relations(sessions, ({ one }) => ({
  user: one(users, { fields: [sessions.userId], references: [users.id] }),
}));

export const insertSessionSchema = createInsertSchema(sessions).omit({
  id: true,
  createdAt: true,
});

export type InsertSession = z.infer<typeof insertSessionSchema>;
export type Session = typeof sessions.$inferSelect;

// ============= AUTH SCHEMAS =============
export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  displayName: z.string().min(2, "Display name must be at least 2 characters"),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;

// ============= SERVICE CATEGORIES =============
export const ServiceCategory = {
  AUTO_TRADING: "auto_trading",
  COPY_TRADING: "copy_trading",
  SIGNAL_SYSTEM: "signal_system",
  OPTION_ANALYSIS: "option_analysis",
  QUANTITATIVE: "quantitative",
  IT_DEVELOPMENT: "it_development",
} as const;
export type ServiceCategoryType = typeof ServiceCategory[keyof typeof ServiceCategory];

// ============= BROKER TYPES =============
export const BrokerType = {
  MT5: "mt5",
  CQG: "cqg",
  INTERACTIVE_BROKERS: "interactive_brokers",
  CUSTOM: "custom",
} as const;
export type BrokerTypeValue = typeof BrokerType[keyof typeof BrokerType];

// ============= SERVICES CATALOG =============
export const services = pgTable("services", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  category: text("category").notNull(),
  description: text("description").notNull(),
  shortDescription: text("short_description").notNull(),
  features: jsonb("features").$type<string[]>().default([]),
  monthlyPrice: real("monthly_price"),
  isCustomPricing: boolean("is_custom_pricing").default(false),
  supportedBrokers: jsonb("supported_brokers").$type<string[]>().default([]),
  isActive: boolean("is_active").default(true),
  displayOrder: integer("display_order").default(0),
  icon: text("icon"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const insertServiceSchema = createInsertSchema(services).omit({
  id: true,
  createdAt: true,
});

export type InsertService = z.infer<typeof insertServiceSchema>;
export type Service = typeof services.$inferSelect;

// ============= SUBSCRIPTIONS =============
export const SubscriptionStatus = {
  ACTIVE: "active",
  CANCELLED: "cancelled",
  EXPIRED: "expired",
  PENDING: "pending",
  SUSPENDED: "suspended",
} as const;
export type SubscriptionStatusType = typeof SubscriptionStatus[keyof typeof SubscriptionStatus];

export const subscriptions = pgTable("subscriptions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  serviceId: varchar("service_id").notNull().references(() => services.id, { onDelete: "cascade" }),
  status: text("status").notNull().default(SubscriptionStatus.PENDING),
  brokerType: text("broker_type"),
  brokerAccountId: text("broker_account_id"),
  monthlyFee: real("monthly_fee").notNull(),
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  nextBillingDate: timestamp("next_billing_date"),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const subscriptionsRelations = relations(subscriptions, ({ one }) => ({
  user: one(users, { fields: [subscriptions.userId], references: [users.id] }),
  service: one(services, { fields: [subscriptions.serviceId], references: [services.id] }),
}));

export const insertSubscriptionSchema = createInsertSchema(subscriptions).omit({
  id: true,
  createdAt: true,
});

export type InsertSubscription = z.infer<typeof insertSubscriptionSchema>;
export type Subscription = typeof subscriptions.$inferSelect;

// ============= SERVICE REQUESTS (Quotations) =============
export const RequestStatus = {
  PENDING: "pending",
  UNDER_REVIEW: "under_review",
  QUOTED: "quoted",
  ACCEPTED: "accepted",
  REJECTED: "rejected",
  COMPLETED: "completed",
} as const;
export type RequestStatusType = typeof RequestStatus[keyof typeof RequestStatus];

export const serviceRequests = pgTable("service_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  serviceId: varchar("service_id").references(() => services.id, { onDelete: "set null" }),
  requestType: text("request_type").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  requirements: jsonb("requirements"),
  preferredBroker: text("preferred_broker"),
  budgetRange: text("budget_range"),
  status: text("status").notNull().default(RequestStatus.PENDING),
  quotedAmount: real("quoted_amount"),
  quotedDetails: text("quoted_details"),
  adminNotes: text("admin_notes"),
  assignedTo: varchar("assigned_to").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const serviceRequestsRelations = relations(serviceRequests, ({ one }) => ({
  user: one(users, { fields: [serviceRequests.userId], references: [users.id] }),
  service: one(services, { fields: [serviceRequests.serviceId], references: [services.id] }),
}));

export const insertServiceRequestSchema = createInsertSchema(serviceRequests).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  quotedAmount: true,
  quotedDetails: true,
  adminNotes: true,
  assignedTo: true,
});

export type InsertServiceRequest = z.infer<typeof insertServiceRequestSchema>;
export type ServiceRequest = typeof serviceRequests.$inferSelect;

// ============= BROKER CONFIGURATIONS =============
export const brokerConfigs = pgTable("broker_configs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  brokerType: text("broker_type").notNull(),
  accountName: text("account_name").notNull(),
  accountId: text("account_id"),
  serverAddress: text("server_address"),
  credentials: jsonb("credentials"),
  isActive: boolean("is_active").default(true),
  lastConnectedAt: timestamp("last_connected_at"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const brokerConfigsRelations = relations(brokerConfigs, ({ one }) => ({
  user: one(users, { fields: [brokerConfigs.userId], references: [users.id] }),
}));

export const insertBrokerConfigSchema = createInsertSchema(brokerConfigs).omit({
  id: true,
  createdAt: true,
  lastConnectedAt: true,
});

export type InsertBrokerConfig = z.infer<typeof insertBrokerConfigSchema>;
export type BrokerConfig = typeof brokerConfigs.$inferSelect;

// ============= BILLING HISTORY =============
export const billingHistory = pgTable("billing_history", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  subscriptionId: varchar("subscription_id").references(() => subscriptions.id, { onDelete: "set null" }),
  amount: real("amount").notNull(),
  currency: text("currency").default("USD"),
  description: text("description").notNull(),
  status: text("status").notNull().default("pending"),
  invoiceNumber: text("invoice_number"),
  paidAt: timestamp("paid_at"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const billingHistoryRelations = relations(billingHistory, ({ one }) => ({
  user: one(users, { fields: [billingHistory.userId], references: [users.id] }),
  subscription: one(subscriptions, { fields: [billingHistory.subscriptionId], references: [subscriptions.id] }),
}));

export const insertBillingHistorySchema = createInsertSchema(billingHistory).omit({
  id: true,
  createdAt: true,
});

export type InsertBillingHistory = z.infer<typeof insertBillingHistorySchema>;
export type BillingHistory = typeof billingHistory.$inferSelect;

// ============= SITE SETTINGS (CMS) =============
export const siteSettings = pgTable("site_settings", {
  id: serial("id").primaryKey(),
  key: text("key").notNull().unique(),
  value: jsonb("value").notNull(),
  updatedBy: varchar("updated_by").references(() => users.id),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const insertSiteSettingSchema = createInsertSchema(siteSettings).omit({
  id: true,
  updatedAt: true,
});

export type InsertSiteSetting = z.infer<typeof insertSiteSettingSchema>;
export type SiteSetting = typeof siteSettings.$inferSelect;

// Site settings value types
export interface CompanyProfileSettings {
  companyName: string;
  tagline: string;
  description: string;
  phone: string;
  email: string;
  address: string;
  foundedYear: number;
}

export interface HeroSettings {
  headline: string;
  subheadline: string;
  primaryCta: string;
  primaryCtaLink: string;
  secondaryCta: string;
  secondaryCtaLink: string;
  backgroundType: "gradient" | "image";
  backgroundValue: string;
}

export interface StatsSettings {
  clientsServed: number;
  yearsExperience: number;
  transactionsProcessed: string;
  uptime: string;
}

// ============= TESTIMONIALS =============
export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  authorName: text("author_name").notNull(),
  authorTitle: text("author_title").notNull(),
  authorCompany: text("author_company"),
  authorAvatar: text("author_avatar"),
  content: text("content").notNull(),
  rating: integer("rating").default(5),
  isPublished: boolean("is_published").default(false),
  displayOrder: integer("display_order").default(0),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const insertTestimonialSchema = createInsertSchema(testimonials).omit({
  id: true,
  createdAt: true,
});

export type InsertTestimonial = z.infer<typeof insertTestimonialSchema>;
export type Testimonial = typeof testimonials.$inferSelect;

// ============= TEAM MEMBERS =============
export const teamMembers = pgTable("team_members", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull(),
  bio: text("bio"),
  avatarUrl: text("avatar_url"),
  linkedinUrl: text("linkedin_url"),
  displayOrder: integer("display_order").default(0),
  isPublished: boolean("is_published").default(true),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const insertTeamMemberSchema = createInsertSchema(teamMembers).omit({
  id: true,
  createdAt: true,
});

export type InsertTeamMember = z.infer<typeof insertTeamMemberSchema>;
export type TeamMember = typeof teamMembers.$inferSelect;

// ============= OTP CODES =============
export const otpCodes = pgTable("otp_codes", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  code: text("code").notNull(),
  type: text("type").notNull(),
  attempts: integer("attempts").default(0),
  expiresAt: timestamp("expires_at").notNull(),
  usedAt: timestamp("used_at"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const insertOtpCodeSchema = createInsertSchema(otpCodes).omit({
  id: true,
  createdAt: true,
  usedAt: true,
});

export type InsertOtpCode = z.infer<typeof insertOtpCodeSchema>;
export type OtpCode = typeof otpCodes.$inferSelect;

// ============= EMAIL LOGS =============
export const emailLogs = pgTable("email_logs", {
  id: serial("id").primaryKey(),
  toEmail: text("to_email").notNull(),
  subject: text("subject").notNull(),
  templateType: text("template_type").notNull(),
  status: text("status").notNull().default("pending"),
  errorMessage: text("error_message"),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const insertEmailLogSchema = createInsertSchema(emailLogs).omit({
  id: true,
  createdAt: true,
});

export type InsertEmailLog = z.infer<typeof insertEmailLogSchema>;
export type EmailLog = typeof emailLogs.$inferSelect;

// ============= OTP VALIDATION SCHEMAS =============
export const sendOtpSchema = z.object({
  email: z.string().email("Invalid email address"),
  type: z.enum(["signup", "signin"]),
});

export const verifyOtpSchema = z.object({
  email: z.string().email("Invalid email address"),
  code: z.string().length(6, "OTP must be 6 digits"),
  type: z.enum(["signup", "signin"]),
});

export const registerWithOtpSchema = registerSchema.extend({
  otpCode: z.string().length(6, "OTP must be 6 digits"),
});

export const loginWithOtpSchema = loginSchema.extend({
  otpCode: z.string().length(6, "OTP must be 6 digits"),
});

export type SendOtpInput = z.infer<typeof sendOtpSchema>;
export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;
export type RegisterWithOtpInput = z.infer<typeof registerWithOtpSchema>;
export type LoginWithOtpInput = z.infer<typeof loginWithOtpSchema>;

// Export OAuth models for Replit Auth (Google, GitHub, etc. login)
export * from "./models/auth";

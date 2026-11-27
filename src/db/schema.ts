import {
  boolean,
  index,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

/**
 * Project enquiries submitted through the website.
 * Stored server-side so no lead is lost even if the email provider is not yet
 * configured or is temporarily unavailable.
 */
export const enquiries = pgTable(
  "enquiries",
  {
    id: serial("id").primaryKey(),
    reference: varchar("reference", { length: 24 }).notNull().unique(),
    fullName: varchar("full_name", { length: 120 }).notNull(),
    email: varchar("email", { length: 254 }).notNull(),
    phone: varchar("phone", { length: 40 }).notNull(),
    company: varchar("company", { length: 160 }),
    service: varchar("service", { length: 120 }).notNull(),
    budget: varchar("budget", { length: 120 }),
    timeline: varchar("timeline", { length: 120 }),
    description: text("description").notNull(),
    consent: boolean("consent").notNull().default(false),
    emailStatus: varchar("email_status", { length: 32 }).notNull().default("pending"),
    emailError: text("email_error"),
    sourcePage: varchar("source_page", { length: 200 }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("enquiries_created_at_idx").on(table.createdAt)],
);

export type Enquiry = typeof enquiries.$inferSelect;
export type NewEnquiry = typeof enquiries.$inferInsert;

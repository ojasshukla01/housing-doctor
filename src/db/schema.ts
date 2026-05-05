import {
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

// Represents the lead capture table created in Phase 2
export const leads = pgTable("leads", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  city: text("city").notNull(),
  urgency: text("urgency").notNull(),
  issue: text("issue").notNull(),
  locale: text("locale").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

// Represents the new dashboard persistence table
export const dashboardRecords = pgTable("dashboard_records", {
  id: uuid("id").primaryKey().defaultRandom(),
  moduleSlug: varchar("module_slug", { length: 100 }).notNull(),
  title: text("title").notNull(),
  meta: text("meta").notNull(),
  status: varchar("status", { length: 50 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

/**
 * Drizzle schema for the school_configs table: a 1-to-1 sibling of
 * schools that holds branding and portal settings, and exports
 * inferred SchoolConfig / NewSchoolConfig / UpdateSchoolConfig types.
 */
import { pgTable, uuid, text, timestamp, jsonb } from "drizzle-orm/pg-core";

import { schools } from "./school.schema";

export const schoolConfigs = pgTable("school_configs", {
  id: uuid("id").defaultRandom().primaryKey(),

  schoolId: uuid("school_id")
    .notNull()
    .unique()
    .references(() => schools.id, { onDelete: "cascade" }),

  logo: text("logo"),
  logoDark: text("logo_dark"),
  favicon: text("favicon"),
  bannerImage: text("banner_image"),
  primaryColor: text("primary_color").default("#a738ec"),
  secondaryColor: text("secondary_color").default("#e1e1ed"),

  appName: text("app_name"),
  customDomain: text("custom_domain"),
  supportEmail: text("support_email"),
  supportPhone: text("support_phone"),

  meta: jsonb("meta"),

  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type SchoolConfig = typeof schoolConfigs.$inferSelect;
export type NewSchoolConfig = typeof schoolConfigs.$inferInsert;
export type UpdateSchoolConfig = Partial<NewSchoolConfig>;

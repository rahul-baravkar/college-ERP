/**
 * Drizzle schema for the schools table: defines columns, the
 * school_type / school_status pgEnums, and exports inferred
 * School / NewSchool / UpdateSchool types used throughout the
 * school module.
 */
import {
  pgTable,
  uuid,
  text,
  integer,
  numeric,
  timestamp,
  pgEnum,
  AnyPgColumn,
} from "drizzle-orm/pg-core";

import { SCHOOL_STATUSES, SCHOOL_TYPES } from "../constants/school.constants";
import { users } from "../../user/schema/user.schema";
import { schoolConfigs } from "./school-config.schema";

export const schoolTypeEnum = pgEnum(
  "school_type",
  SCHOOL_TYPES as unknown as [string, ...string[]],
);

export const schoolStatusEnum = pgEnum(
  "school_status",
  SCHOOL_STATUSES as unknown as [string, ...string[]],
);

export const schools = pgTable("schools", {
  id: uuid("id").defaultRandom().primaryKey(),

  name: text("name").notNull(),
  code: text("code").unique().notNull(),
  type: schoolTypeEnum("type").notNull().default("school"),
  status: schoolStatusEnum("status").notNull().default("active"),

  email: text("email"),
  phone: text("phone"),
  website: text("website"),
  addressLine1: text("address_line1"),
  addressLine2: text("address_line2"),
  city: text("city"),
  state: text("state"),
  postalCode: text("postal_code"),
  countryCode: text("country_code").default("IN"),
  latitude: numeric("latitude"),
  longitude: numeric("longitude"),
  timezone: text("timezone").default("Asia/Kolkata"),

  affiliationNo: text("affiliation_no"),
  foundedYear: integer("founded_year"),

  createdBy: uuid("created_by").references((): AnyPgColumn => users.id),
  schoolConfigId: uuid("school_config_id").references(
    (): AnyPgColumn => schoolConfigs.id,
  ),

  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type School = typeof schools.$inferSelect;
export type NewSchool = typeof schools.$inferInsert;
export type UpdateSchool = Partial<NewSchool>;

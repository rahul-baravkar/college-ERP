/**
 * Drizzle schema for the admin_profiles table: links a user to a school
 * in an admin capacity and tracks lifecycle status via the shared
 * profile_status pgEnum.
 */
import {
  pgTable,
  uuid,
  timestamp,
  pgEnum,
  AnyPgColumn,
  uniqueIndex,
} from "drizzle-orm/pg-core";

import { PROFILE_STATUSES } from "../constants/user-profile.constants";
import { users } from "../../user/schema/user.schema";
import { schools } from "../../school/schema/school.schema";

export const profileStatusEnum = pgEnum(
  "profile_status",
  PROFILE_STATUSES as unknown as [string, ...string[]],
);

export const adminProfiles = pgTable(
  "admin_profiles",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    userId: uuid("user_id")
      .notNull()
      .references((): AnyPgColumn => users.id, { onDelete: "cascade" }),

    schoolId: uuid("school_id")
      .notNull()
      .references((): AnyPgColumn => schools.id, { onDelete: "cascade" }),

    status: profileStatusEnum("status").notNull().default("active"),

    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => ({
    userIdUnique: uniqueIndex("admin_profiles_user_id_unique").on(table.userId),
  }),
);

export type AdminProfile = typeof adminProfiles.$inferSelect;
export type NewAdminProfile = typeof adminProfiles.$inferInsert;
export type UpdateAdminProfile = Partial<NewAdminProfile>;

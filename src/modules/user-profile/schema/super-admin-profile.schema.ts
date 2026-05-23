/**
 * Drizzle schema for the super_admin_profiles table: system-level
 * profile that is not bound to a school. user_id is unique so a user
 * can hold at most one super-admin profile.
 */
import {
  pgTable,
  uuid,
  timestamp,
  uniqueIndex,
  AnyPgColumn,
} from "drizzle-orm/pg-core";

import { profileStatusEnum } from "./admin-profile.schema";
import { users } from "../../user/schema/user.schema";

export const superAdminProfiles = pgTable(
  "super_admin_profiles",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    userId: uuid("user_id")
      .notNull()
      .references((): AnyPgColumn => users.id, { onDelete: "cascade" }),

    status: profileStatusEnum("status").notNull().default("active"),

    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => ({
    userIdUnique: uniqueIndex("super_admin_profiles_user_id_unique").on(
      table.userId,
    ),
  }),
);

export type SuperAdminProfile = typeof superAdminProfiles.$inferSelect;
export type NewSuperAdminProfile = typeof superAdminProfiles.$inferInsert;
export type UpdateSuperAdminProfile = Partial<NewSuperAdminProfile>;

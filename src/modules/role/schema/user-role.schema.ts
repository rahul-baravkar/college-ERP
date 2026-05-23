/**
 * Drizzle schema for the user_roles join table: maps users to roles
 * within a school context and tracks who created the assignment.
 */
import { pgTable, uuid, timestamp, AnyPgColumn } from "drizzle-orm/pg-core";

import { roles, roleStatusEnum } from "./role.schema";
import { schools } from "../../school/schema/school.schema";
import { users } from "../../user/schema/user.schema";

export const userRoles = pgTable("user_roles", {
  id: uuid("id").defaultRandom().primaryKey(),

  schoolId: uuid("school_id")
    .notNull()
    .references((): AnyPgColumn => schools.id),

  userId: uuid("user_id")
    .notNull()
    .references((): AnyPgColumn => users.id),

  roleId: uuid("role_id")
    .notNull()
    .references((): AnyPgColumn => roles.id),

  status: roleStatusEnum("status").notNull().default("active"),

  createdBy: uuid("created_by").references((): AnyPgColumn => users.id),

  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type UserRole = typeof userRoles.$inferSelect;
export type NewUserRole = typeof userRoles.$inferInsert;
export type UpdateUserRole = Partial<NewUserRole>;

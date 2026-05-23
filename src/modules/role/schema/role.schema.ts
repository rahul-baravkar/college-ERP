/**
 * Drizzle schema for the roles table: defines columns, the role_name
 * pgEnum, and the (school_id, name) unique index. school_id is nullable
 * so the system-level super_admin role can exist without a school.
 */
import {
  pgTable,
  uuid,
  text,
  timestamp,
  pgEnum,
  uniqueIndex,
  AnyPgColumn,
} from "drizzle-orm/pg-core";

import { ROLE_NAMES, ROLE_STATUSES } from "../constants/role.constants";
import { schools } from "../../school/schema/school.schema";

export const roleNameEnum = pgEnum(
  "role_name",
  ROLE_NAMES as unknown as [string, ...string[]],
);

export const roleStatusEnum = pgEnum(
  "role_status",
  ROLE_STATUSES as unknown as [string, ...string[]],
);

export const roles = pgTable(
  "roles",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    schoolId: uuid("school_id")
      .notNull()
      .references((): AnyPgColumn => schools.id),

    name: roleNameEnum("name").notNull(),
    label: text("label").notNull(),
    description: text("description"),

    status: roleStatusEnum("status").notNull().default("active"),

    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => ({
    schoolIdNameUnique: uniqueIndex("roles_school_id_name_unique").on(
      table.schoolId,
      table.name,
    ),
  }),
);

export type Role = typeof roles.$inferSelect;
export type NewRole = typeof roles.$inferInsert;
export type UpdateRole = Partial<NewRole>;

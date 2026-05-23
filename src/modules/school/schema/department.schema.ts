/**
 * Drizzle schema for the departments table: an academic department
 * within a school+batch (e.g. "Computer Science & Engineering"). Owns
 * the department_status pgEnum and a (school_id, batch_id, code)
 * unique index so each department code is unique per school+batch.
 */
import {
  pgTable,
  uuid,
  text,
  integer,
  timestamp,
  pgEnum,
  uniqueIndex,
  AnyPgColumn,
} from "drizzle-orm/pg-core";

import { DEPARTMENT_STATUSES } from "../constants/school.constants";
import { schools } from "./school.schema";
import { batches } from "./batch.schema";
import { users } from "../../user/schema/user.schema";

export const departmentStatusEnum = pgEnum(
  "department_status",
  DEPARTMENT_STATUSES as unknown as [string, ...string[]],
);

export const departments = pgTable(
  "departments",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    schoolId: uuid("school_id")
      .notNull()
      .references((): AnyPgColumn => schools.id),

    batchId: uuid("batch_id")
      .notNull()
      .references((): AnyPgColumn => batches.id),

    name: text("name").notNull(),
    code: text("code"),

    hodId: uuid("hod_id").references((): AnyPgColumn => users.id),

    totalSemesters: integer("total_semesters").notNull().default(8),
    intakeCapacity: integer("intake_capacity"),

    status: departmentStatusEnum("status").notNull().default("active"),

    createdBy: uuid("created_by").references((): AnyPgColumn => users.id),

    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => ({
    schoolBatchCodeUnique: uniqueIndex(
      "departments_school_id_batch_id_code_unique",
    ).on(table.schoolId, table.batchId, table.code),
  }),
);

export type Department = typeof departments.$inferSelect;
export type NewDepartment = typeof departments.$inferInsert;
export type UpdateDepartment = Partial<NewDepartment>;

/**
 * Drizzle schema for the divisions table: a section/division within a
 * semester (e.g. "Division A"). Denormalizes school_id, batch_id and
 * department_id for fast per-tenant queries. Owns the division_status
 * pgEnum and a (school_id, batch_id, department_id, semester_id, code)
 * unique index — code is unique within the full ancestor path.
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

import { DIVISION_STATUSES } from "../constants/school.constants";
import { schools } from "./school.schema";
import { batches } from "./batch.schema";
import { departments } from "./department.schema";
import { semesters } from "./semester.schema";
import { users } from "../../user/schema/user.schema";

export const divisionStatusEnum = pgEnum(
  "division_status",
  DIVISION_STATUSES as unknown as [string, ...string[]],
);

export const divisions = pgTable(
  "divisions",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    schoolId: uuid("school_id")
      .notNull()
      .references((): AnyPgColumn => schools.id),

    batchId: uuid("batch_id")
      .notNull()
      .references((): AnyPgColumn => batches.id),

    departmentId: uuid("department_id")
      .notNull()
      .references((): AnyPgColumn => departments.id),

    semesterId: uuid("semester_id")
      .notNull()
      .references((): AnyPgColumn => semesters.id),

    name: text("name").notNull(),
    code: text("code").notNull(),

    maxStrength: integer("max_strength"),
    currentStrength: integer("current_strength").notNull().default(0),

    status: divisionStatusEnum("status").notNull().default("active"),

    createdBy: uuid("created_by").references((): AnyPgColumn => users.id),

    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => ({
    schoolBatchDeptSemesterCodeUnique: uniqueIndex(
      "divisions_school_id_batch_id_department_id_semester_id_code_unique",
    ).on(
      table.schoolId,
      table.batchId,
      table.departmentId,
      table.semesterId,
      table.code,
    ),
  }),
);

export type Division = typeof divisions.$inferSelect;
export type NewDivision = typeof divisions.$inferInsert;
export type UpdateDivision = Partial<NewDivision>;

/**
 * Drizzle schema for the sub_divisions table: a partition inside a
 * division (e.g. "A1", "A2"). Denormalizes school_id, batch_id,
 * department_id and semester_id for fast per-tenant queries. Owns the
 * sub_division_status pgEnum and a (school_id, batch_id, department_id,
 * semester_id, division_id, code) unique index — code is unique within
 * the full ancestor path.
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

import { SUB_DIVISION_STATUSES } from "../constants/school.constants";
import { schools } from "./school.schema";
import { batches } from "./batch.schema";
import { departments } from "./department.schema";
import { semesters } from "./semester.schema";
import { divisions } from "./division.schema";
import { users } from "../../user/schema/user.schema";

export const subDivisionStatusEnum = pgEnum(
  "sub_division_status",
  SUB_DIVISION_STATUSES as unknown as [string, ...string[]],
);

export const subDivisions = pgTable(
  "sub_divisions",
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

    divisionId: uuid("division_id")
      .notNull()
      .references((): AnyPgColumn => divisions.id),

    name: text("name").notNull(),
    code: text("code").notNull(),

    maxStrength: integer("max_strength"),
    currentStrength: integer("current_strength").notNull().default(0),

    status: subDivisionStatusEnum("status").notNull().default("active"),

    createdBy: uuid("created_by").references((): AnyPgColumn => users.id),

    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => ({
    schoolBatchDeptSemesterDivisionCodeUnique: uniqueIndex(
      "sub_divisions_school_batch_dept_semester_division_code_unique",
    ).on(
      table.schoolId,
      table.batchId,
      table.departmentId,
      table.semesterId,
      table.divisionId,
      table.code,
    ),
  }),
);

export type SubDivision = typeof subDivisions.$inferSelect;
export type NewSubDivision = typeof subDivisions.$inferInsert;
export type UpdateSubDivision = Partial<NewSubDivision>;

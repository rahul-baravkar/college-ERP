/**
 * Drizzle schema for the semesters table: a numbered semester instance
 * for a (department, batch) pair. Owns the semester_status pgEnum and
 * a (school_id, batch_id, department_id, code) unique index — the
 * semester sequence number is unique within a school+batch+department.
 */
import {
  pgTable,
  uuid,
  integer,
  boolean,
  date,
  timestamp,
  pgEnum,
  uniqueIndex,
  AnyPgColumn,
} from "drizzle-orm/pg-core";

import { SEMESTER_STATUSES } from "../constants/school.constants";
import { schools } from "./school.schema";
import { batches } from "./batch.schema";
import { departments } from "./department.schema";
import { users } from "../../user/schema/user.schema";

export const semesterStatusEnum = pgEnum(
  "semester_status",
  SEMESTER_STATUSES as unknown as [string, ...string[]],
);

export const semesters = pgTable(
  "semesters",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    schoolId: uuid("school_id")
      .notNull()
      .references((): AnyPgColumn => schools.id),

    departmentId: uuid("department_id")
      .notNull()
      .references((): AnyPgColumn => departments.id),

    batchId: uuid("batch_id")
      .notNull()
      .references((): AnyPgColumn => batches.id),

    code: integer("code").notNull(),

    startDate: date("start_date").notNull(),
    endDate: date("end_date").notNull(),

    status: semesterStatusEnum("status").notNull().default("upcoming"),
    isCurrent: boolean("is_current").notNull().default(false),

    isResultPublished: boolean("is_result_published").notNull().default(false),
    resultPublishedAt: timestamp("result_published_at", {
      withTimezone: true,
    }),

    createdBy: uuid("created_by").references((): AnyPgColumn => users.id),

    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => ({
    schoolBatchDeptCodeUnique: uniqueIndex(
      "semesters_school_id_batch_id_department_id_code_unique",
    ).on(table.schoolId, table.batchId, table.departmentId, table.code),
  }),
);

export type Semester = typeof semesters.$inferSelect;
export type NewSemester = typeof semesters.$inferInsert;
export type UpdateSemester = Partial<NewSemester>;

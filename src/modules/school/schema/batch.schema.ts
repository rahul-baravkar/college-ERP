/**
 * Drizzle schema for the batches table: a cohort of students within a
 * school spanning start_year → end_year. Owns the batch_status pgEnum
 * and a (school_id, code) unique index so each batch code is unique
 * per school.
 */
import {
  pgTable,
  uuid,
  text,
  integer,
  boolean,
  date,
  timestamp,
  pgEnum,
  uniqueIndex,
  AnyPgColumn,
} from "drizzle-orm/pg-core";

import { BATCH_STATUSES } from "../constants/school.constants";
import { schools } from "./school.schema";
import { users } from "../../user/schema/user.schema";

export const batchStatusEnum = pgEnum(
  "batch_status",
  BATCH_STATUSES as unknown as [string, ...string[]],
);

export const batches = pgTable(
  "batches",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    schoolId: uuid("school_id")
      .notNull()
      .references((): AnyPgColumn => schools.id),

    name: text("name").notNull(),
    code: text("code").notNull(),

    startYear: integer("start_year").notNull(),
    endYear: integer("end_year").notNull(),

    status: batchStatusEnum("status").notNull().default("upcoming"),

    isGraduated: boolean("is_graduated").notNull().default(false),
    graduatedAt: date("graduated_at"),

    createdBy: uuid("created_by").references((): AnyPgColumn => users.id),

    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => ({
    schoolIdCodeUnique: uniqueIndex("batches_school_id_code_unique").on(
      table.schoolId,
      table.code,
    ),
  }),
);

export type Batch = typeof batches.$inferSelect;
export type NewBatch = typeof batches.$inferInsert;
export type UpdateBatch = Partial<NewBatch>;

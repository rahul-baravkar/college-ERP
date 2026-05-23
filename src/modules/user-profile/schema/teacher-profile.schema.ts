/**
 * Drizzle schema for the teacher_profiles table: links a user to a
 * school in a teaching capacity, stores the teacher bio, and tracks
 * lifecycle status via the shared profile_status pgEnum.
 */
import {
  pgTable,
  uuid,
  text,
  timestamp,
  uniqueIndex,
  AnyPgColumn,
} from "drizzle-orm/pg-core";

import { profileStatusEnum } from "./admin-profile.schema";
import { users } from "../../user/schema/user.schema";
import { schools } from "../../school/schema/school.schema";

export const teacherProfiles = pgTable(
  "teacher_profiles",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    userId: uuid("user_id")
      .notNull()
      .references((): AnyPgColumn => users.id, { onDelete: "cascade" }),

    schoolId: uuid("school_id")
      .notNull()
      .references((): AnyPgColumn => schools.id, { onDelete: "cascade" }),

    bio: text("bio"),

    status: profileStatusEnum("status").notNull().default("active"),

    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => ({
    userIdUnique: uniqueIndex("teacher_profiles_user_id_unique").on(
      table.userId,
    ),
  }),
);

export type TeacherProfile = typeof teacherProfiles.$inferSelect;
export type NewTeacherProfile = typeof teacherProfiles.$inferInsert;
export type UpdateTeacherProfile = Partial<NewTeacherProfile>;

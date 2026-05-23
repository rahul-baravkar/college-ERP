/**
 * Literal value sets used by the role module: the role names powering
 * the role_name pgEnum and status values powering the role_status
 * pgEnum (shared by the roles and user_roles tables). ROLE is the
 * named lookup used by route guards and tenant checks so callers don't
 * sprinkle raw strings.
 */
export const ROLE = {
  STUDENT: "student",
  TEACHER: "teacher",
  CLASS_TEACHER: "class_teacher",
  HOD: "hod",
  SCHOOL_ADMIN: "school_admin",
  SUPER_ADMIN: "super_admin",
} as const;

export const ROLE_NAMES = [
  ROLE.STUDENT,
  ROLE.TEACHER,
  ROLE.CLASS_TEACHER,
  ROLE.HOD,
  ROLE.SCHOOL_ADMIN,
  ROLE.SUPER_ADMIN,
] as const;

export const ROLE_STATUSES = ["active", "inactive", "archived"] as const;

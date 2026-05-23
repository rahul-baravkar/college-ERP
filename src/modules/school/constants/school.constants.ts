/**
 * Literal value sets used by the school module: type and status values
 * powering the school_type / school_status pgEnums plus the lifecycle
 * statuses for the academic hierarchy (batches → departments →
 * semesters → divisions → sub_divisions).
 */
export const SCHOOL_TYPES = [
  "school",
  "college",
  "university",
  "institute",
] as const;

export const SCHOOL_STATUSES = [
  "active",
  "inactive",
  "suspended",
  "archived",
] as const;

export const BATCH_STATUSES = [
  "upcoming",
  "active",
  "completed",
  "archived",
] as const;

export const DEPARTMENT_STATUSES = ["active", "inactive", "archived"] as const;

export const SEMESTER_STATUSES = [
  "upcoming",
  "active",
  "completed",
  "archived",
] as const;

export const DIVISION_STATUSES = [
  "active",
  "inactive",
  "merged",
  "archived",
] as const;

export const SUB_DIVISION_STATUSES = [
  "active",
  "inactive",
  "archived",
] as const;

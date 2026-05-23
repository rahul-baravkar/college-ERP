/**
 * Literal value sets used by the user module: status values powering
 * the user_status pgEnum and gender values accepted by the validators.
 */
export const USER_STATUSES = [
  "active",
  "inactive",
  "suspended",
  "blocked",
  "archived",
] as const;

export const GENDERS = [
  "male",
  "female",
  "other",
  "prefer_not_to_say",
] as const;

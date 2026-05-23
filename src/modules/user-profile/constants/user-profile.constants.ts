/**
 * Literal value sets used by the user-profile module: status values
 * powering the profile_status pgEnum shared by the admin_profiles and
 * super_admin_profiles tables.
 */
export const PROFILE_STATUSES = ["active", "inactive", "archived"] as const;

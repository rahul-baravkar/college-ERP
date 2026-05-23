/**
 * Barrel re-export of the user-profile schemas so Drizzle config and
 * other modules can import schemas from a flat `src/schema` path.
 */
export * from "../modules/user-profile/schema/admin-profile.schema";
export * from "../modules/user-profile/schema/super-admin-profile.schema";
export * from "../modules/user-profile/schema/teacher-profile.schema";

/**
 * Barrel re-export of the school schema so Drizzle config and other
 * modules can import schemas from a flat `src/schema` path.
 */
export * from "../modules/school/schema/school.schema";
export * from "../modules/school/schema/school-config.schema";
export * from "../modules/school/schema/batch.schema";
export * from "../modules/school/schema/department.schema";
export * from "../modules/school/schema/semester.schema";
export * from "../modules/school/schema/division.schema";
export * from "../modules/school/schema/sub-division.schema";

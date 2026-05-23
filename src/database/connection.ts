/**
 * Postgres connection: configures the pg Pool, exposes a Drizzle ORM
 * instance bound to the app schema, and provides connect/disconnect helpers
 * used during server startup and shutdown.
 */
import { drizzle, NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

import env from "../config/env.config";
import logger from "../logger/winston.logger";
import { users } from "../modules/user/schema/user.schema";
import { schools } from "../modules/school/schema/school.schema";
import { schoolConfigs } from "../modules/school/schema/school-config.schema";
import { batches } from "../modules/school/schema/batch.schema";
import { departments } from "../modules/school/schema/department.schema";
import { semesters } from "../modules/school/schema/semester.schema";
import { divisions } from "../modules/school/schema/division.schema";
import { subDivisions } from "../modules/school/schema/sub-division.schema";
import { roles } from "../modules/role/schema/role.schema";
import { userRoles } from "../modules/role/schema/user-role.schema";
import { adminProfiles } from "../modules/user-profile/schema/admin-profile.schema";
import { superAdminProfiles } from "../modules/user-profile/schema/super-admin-profile.schema";
import { teacherProfiles } from "../modules/user-profile/schema/teacher-profile.schema";

const schema = {
  users,
  schools,
  schoolConfigs,
  batches,
  departments,
  semesters,
  divisions,
  subDivisions,
  roles,
  userRoles,
  adminProfiles,
  superAdminProfiles,
  teacherProfiles,
};

const pool = new Pool({
  host: env.db.host,
  port: env.db.port,
  database: env.db.name,
  user: env.db.user,
  password: env.db.password,
  ssl: env.app.isProd ? { rejectUnauthorized: false } : false,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

export const db: NodePgDatabase<typeof schema> = drizzle(pool, {
  schema,
  logger: env.app.isDev,
});

export type DB = typeof db;

export const connectDatabase = async (): Promise<void> => {
  try {
    const client = await pool.connect();
    await client.query("SELECT 1");
    client.release();
    logger.info(`Database connected successfully`);
  } catch (error) {
    if (error instanceof Error) {
      logger.error(
        "Database connection failed:" +
          JSON.stringify({
            message: error.message,
            stack: error.stack,
          }),
      );
    } else {
      logger.error("Database connection failed:", error);
    }
    process.exit(1);
  }
};

export const disconnectDatabase = async (): Promise<void> => {
  await pool.end();
  logger.info("Database disconnected");
};

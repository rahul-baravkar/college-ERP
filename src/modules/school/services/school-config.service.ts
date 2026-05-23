/**
 * SchoolConfig data-access service: encapsulates Drizzle queries against
 * the school_configs table so the school controller can manage branding
 * and portal settings without touching persistence directly.
 */
import { eq } from "drizzle-orm";

import { db } from "../../../database/connection";
import {
  NewSchoolConfig,
  UpdateSchoolConfig,
  schoolConfigs,
} from "../schema/school-config.schema";

class SchoolConfigService {
  private schoolConfigs;

  constructor(schoolConfigsTable: typeof schoolConfigs) {
    this.schoolConfigs = schoolConfigsTable;
  }

  async getById(id: string) {
    const [config] = await db
      .select()
      .from(this.schoolConfigs)
      .where(eq(this.schoolConfigs.id, id));

    return config;
  }

  async getBySchoolId(schoolId: string) {
    const [config] = await db
      .select()
      .from(this.schoolConfigs)
      .where(eq(this.schoolConfigs.schoolId, schoolId));

    return config;
  }

  async createConfig(data: NewSchoolConfig) {
    const [config] = await db
      .insert(this.schoolConfigs)
      .values(data)
      .returning();
    return config;
  }

  async updateConfig(id: string, data: UpdateSchoolConfig) {
    const [config] = await db
      .update(this.schoolConfigs)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(this.schoolConfigs.id, id))
      .returning();

    return config;
  }
}

export default SchoolConfigService;

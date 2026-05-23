/**
 * School data-access service: encapsulates Drizzle queries against the
 * schools table (list/find/create/update/status-change) so controllers
 * stay persistence-agnostic.
 */
import { and, asc, count, desc, eq, ilike, or, SQL } from "drizzle-orm";

import { db } from "../../../database/connection";
import { NewSchool, UpdateSchool, schools } from "../schema/school.schema";
import { schoolConfigs } from "../schema/school-config.schema";
import { SchoolStatus, SchoolType } from "../types/school.types";

export interface ListSchoolsOptions {
  page: number;
  limit: number;
  search?: string;
  status?: SchoolStatus;
  type?: SchoolType;
}

class SchoolService {
  private schools;

  constructor(schoolsTable: typeof schools) {
    this.schools = schoolsTable;
  }

  async getSchoolById(id: string) {
    const [school] = await db
      .select()
      .from(this.schools)
      .where(eq(this.schools.id, id));

    return school;
  }

  async getSchoolByCode(code: string) {
    const [school] = await db
      .select()
      .from(this.schools)
      .where(eq(this.schools.code, code));

    return school;
  }

  async getSchoolWithConfig(id: string) {
    const [row] = await db
      .select({ school: this.schools, config: schoolConfigs })
      .from(this.schools)
      .leftJoin(
        schoolConfigs,
        eq(schoolConfigs.id, this.schools.schoolConfigId),
      )
      .where(eq(this.schools.id, id));

    if (!row) return null;
    return { ...row.school, config: row.config };
  }

  async listSchools(options: ListSchoolsOptions) {
    const { page, limit, search, status, type } = options;

    const conditions: SQL[] = [];

    if (search) {
      const pattern = `%${search}%`;
      const searchClause = or(
        ilike(this.schools.name, pattern),
        ilike(this.schools.code, pattern),
        ilike(this.schools.email, pattern),
        ilike(this.schools.phone, pattern),
        ilike(this.schools.city, pattern),
        ilike(this.schools.state, pattern),
        ilike(this.schools.postalCode, pattern),
        ilike(this.schools.countryCode, pattern),
        ilike(this.schools.website, pattern),
      );
      if (searchClause) conditions.push(searchClause);
    }

    if (status) conditions.push(eq(this.schools.status, status));
    if (type) conditions.push(eq(this.schools.type, type));

    const where = conditions.length ? and(...conditions) : undefined;
    const offset = (page - 1) * limit;

    const [items, totalRows] = await Promise.all([
      db
        .select({ school: this.schools, config: schoolConfigs })
        .from(this.schools)
        .leftJoin(
          schoolConfigs,
          eq(schoolConfigs.id, this.schools.schoolConfigId),
        )
        .where(where)
        .orderBy(desc(this.schools.createdAt), asc(this.schools.name))
        .limit(limit)
        .offset(offset),
      db.select({ value: count() }).from(this.schools).where(where),
    ]);

    const total = totalRows[0]?.value ?? 0;
    const data = items.map((row) => ({ ...row.school, config: row.config }));

    return {
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
    };
  }

  async createSchool(data: NewSchool) {
    const [school] = await db.insert(this.schools).values(data).returning();
    return school;
  }

  async updateSchool(id: string, data: UpdateSchool) {
    const [school] = await db
      .update(this.schools)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(this.schools.id, id))
      .returning();

    return school;
  }

  async changeSchoolStatus(id: string, status: SchoolStatus) {
    const [school] = await db
      .update(this.schools)
      .set({ status, updatedAt: new Date() })
      .where(eq(this.schools.id, id))
      .returning();

    return school;
  }
}

export default SchoolService;

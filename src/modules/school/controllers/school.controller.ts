/**
 * School controller: HTTP handlers for school CRUD plus status change.
 * Orchestrates SchoolService and SchoolConfigService, enforces the
 * unique-code rule, pairs every new school with a school_config row, and
 * shapes responses with ApiResponse / ApiError.
 */
import { Logger } from "winston";
import { Request, Response } from "express";

import ApiError from "../../../utils/api-error";
import ApiResponse from "../../../utils/api-response";
import ERROR_MESSAGE from "../../../constants/error-message.constants";
import { CustomRequest } from "../../../types/common.types";

import SchoolService from "../services/school.service";
import SchoolConfigService from "../services/school-config.service";
import {
  IChangeSchoolStatusBody,
  ICreateSchoolBody,
  IListSchoolsQuery,
  IUpdateSchoolBody,
} from "../types/school.types";

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;

const toPositiveInt = (value: unknown, fallback: number, max?: number) => {
  const parsed = Number.parseInt(String(value ?? ""), 10);
  if (!Number.isFinite(parsed) || parsed < 1) return fallback;
  if (max && parsed > max) return max;
  return parsed;
};

class SchoolController {
  constructor(
    private schoolService: SchoolService,
    private schoolConfigService: SchoolConfigService,
    private logger: Logger,
  ) {}

  async createSchool(req: CustomRequest<ICreateSchoolBody>, res: Response) {
    const data = req.body;
    const createdBy = req.user?.id ?? null;

    this.logger.info({
      event: "SCHOOL_CREATE_ATTEMPT",
      code: data.code,
    });

    const existing = await this.schoolService.getSchoolByCode(data.code);
    if (existing) {
      throw new ApiError(409, ERROR_MESSAGE.SCHOOL_CODE_ALREADY_EXISTS);
    }

    const { config, ...schoolFields } = data;

    const school = await this.schoolService.createSchool({
      ...schoolFields,
      createdBy,
    });

    const schoolConfig = await this.schoolConfigService.createConfig({
      schoolId: school.id,
      ...(config ?? {}),
    });

    const updated = await this.schoolService.updateSchool(school.id, {
      schoolConfigId: schoolConfig.id,
    });

    this.logger.info({
      event: "SCHOOL_CREATE_SUCCESS",
      schoolId: school.id,
      schoolConfigId: schoolConfig.id,
    });

    return res
      .status(201)
      .json(
        new ApiResponse(
          201,
          { ...updated, config: schoolConfig },
          "School created successfully.",
        ),
      );
  }

  async updateSchool(req: CustomRequest<IUpdateSchoolBody>, res: Response) {
    const id = req.params.id as string;
    const { config, ...schoolFields } = req.body;

    const existing = await this.schoolService.getSchoolById(id);
    if (!existing) {
      throw new ApiError(404, ERROR_MESSAGE.SCHOOL_NOT_FOUND);
    }

    const updated = await this.schoolService.updateSchool(id, schoolFields);

    let updatedConfig = null;
    if (config && existing.schoolConfigId) {
      updatedConfig = await this.schoolConfigService.updateConfig(
        existing.schoolConfigId,
        config,
      );
    } else if (existing.schoolConfigId) {
      updatedConfig = await this.schoolConfigService.getById(
        existing.schoolConfigId,
      );
    }

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          { ...updated, config: updatedConfig },
          "School updated successfully.",
        ),
      );
  }

  async listSchools(req: Request, res: Response) {
    const q = req.query as IListSchoolsQuery;

    const page = toPositiveInt(q.page, DEFAULT_PAGE);
    const limit = toPositiveInt(q.limit, DEFAULT_LIMIT, MAX_LIMIT);

    const result = await this.schoolService.listSchools({
      page,
      limit,
      search: q.search?.trim() || undefined,
      status: q.status,
      type: q.type,
    });

    return res
      .status(200)
      .json(new ApiResponse(200, result, "Schools fetched successfully."));
  }

  async getSchool(req: Request, res: Response) {
    const id = req.params.id as string;

    const school = await this.schoolService.getSchoolWithConfig(id);
    if (!school) {
      throw new ApiError(404, ERROR_MESSAGE.SCHOOL_NOT_FOUND);
    }

    return res
      .status(200)
      .json(new ApiResponse(200, school, "School fetched successfully."));
  }

  async changeStatus(
    req: CustomRequest<IChangeSchoolStatusBody>,
    res: Response,
  ) {
    const id = req.params.id as string;
    const { status } = req.body;

    const existing = await this.schoolService.getSchoolById(id);
    if (!existing) {
      throw new ApiError(404, ERROR_MESSAGE.SCHOOL_NOT_FOUND);
    }

    const updated = await this.schoolService.changeSchoolStatus(id, status);

    this.logger.info({
      event: "SCHOOL_STATUS_CHANGED",
      schoolId: id,
      status,
    });

    return res
      .status(200)
      .json(new ApiResponse(200, updated, "School status updated."));
  }
}

export default SchoolController;

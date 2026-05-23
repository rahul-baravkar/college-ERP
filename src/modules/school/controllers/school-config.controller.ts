/**
 * SchoolConfig controller: HTTP handlers for the dedicated school-config
 * endpoints. Enforces tenant boundaries via req.userRoles — read is
 * allowed for any active member of the school, update is restricted to
 * school_admin assignments scoped to the same schoolId.
 */
import { Logger } from "winston";
import { Response } from "express";

import ApiError from "../../../utils/api-error";
import ApiResponse from "../../../utils/api-response";
import ERROR_MESSAGE from "../../../constants/error-message.constants";
import { CustomRequest } from "../../../types/common.types";

import { ROLE } from "../../role/constants/role.constants";
import SchoolConfigService from "../services/school-config.service";
import { ISchoolConfigBody } from "../types/school.types";

class SchoolConfigController {
  constructor(
    private schoolConfigService: SchoolConfigService,
    private logger: Logger,
  ) {}

  async getConfig(req: CustomRequest, res: Response) {
    const userSchoolId = req.user?.schoolId as string;
    const schoolId = req.params.schoolId as string;

    const isMember = schoolId === userSchoolId;
    if (!isMember) {
      throw new ApiError(403, ERROR_MESSAGE.PERMISSION_DENIED);
    }

    const config = await this.schoolConfigService.getBySchoolId(schoolId);
    if (!config) {
      throw new ApiError(404, ERROR_MESSAGE.SCHOOL_CONFIG_NOT_FOUND);
    }

    return res
      .status(200)
      .json(
        new ApiResponse(200, config, "School config fetched successfully."),
      );
  }

  async updateConfig(req: CustomRequest<ISchoolConfigBody>, res: Response) {
    const userSchoolId = req.user?.schoolId as string;
    const schoolId = req.params.schoolId as string;
    const data = req.body;

    const isMember = schoolId === userSchoolId;
    const isAdminOfSchool = req.userRoles?.some(
      (r) => r.name === ROLE.SCHOOL_ADMIN && r.schoolId === schoolId,
    );
    if (!isAdminOfSchool || !isMember) {
      throw new ApiError(403, ERROR_MESSAGE.PERMISSION_DENIED);
    }

    const existing = await this.schoolConfigService.getBySchoolId(schoolId);
    if (!existing) {
      throw new ApiError(404, ERROR_MESSAGE.SCHOOL_CONFIG_NOT_FOUND);
    }

    const updated = await this.schoolConfigService.updateConfig(
      existing.id,
      data,
    );

    this.logger.info({
      event: "SCHOOL_CONFIG_UPDATED",
      schoolId,
      schoolConfigId: existing.id,
    });

    return res
      .status(200)
      .json(
        new ApiResponse(200, updated, "School config updated successfully."),
      );
  }
}

export default SchoolConfigController;

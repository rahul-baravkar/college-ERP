/**
 * School-config route definitions: wires SchoolConfigController and
 * exposes a GET (any active member of the school) and PATCH (school_admin
 * of that school) endpoint, each guarded by JWT plus a per-route role
 * check. Tenant scoping by schoolId lives in the controller.
 */
import { Router } from "express";

import logger from "../../../logger/winston.logger";
import asyncHandler from "../../../utils/async-handler";
import validateMiddleware from "../../../middlewares/validate.middleware";
import { verifyJWT } from "../../../middlewares/auth.middleware";
import { requireRoles } from "../../../middlewares/role.middleware";

import { ROLE, ROLE_NAMES } from "../../role/constants/role.constants";
import { RoleName } from "../../role/types/role.types";
import { schoolConfigs } from "../schema/school-config.schema";
import SchoolConfigService from "../services/school-config.service";
import SchoolConfigController from "../controllers/school-config.controller";
import {
  schoolConfigSchoolIdParamValidator,
  updateSchoolConfigValidator,
} from "../validators/school-config.validator";

const schoolConfigService = new SchoolConfigService(schoolConfigs);
const schoolConfigController = new SchoolConfigController(
  schoolConfigService,
  logger,
);

const schoolConfigRouter: Router = Router();

schoolConfigRouter.get(
  "/:schoolId",
  verifyJWT,
  requireRoles(...(ROLE_NAMES as readonly RoleName[])),
  schoolConfigSchoolIdParamValidator,
  validateMiddleware,
  asyncHandler((req, res) => schoolConfigController.getConfig(req, res)),
);

schoolConfigRouter.patch(
  "/:schoolId",
  verifyJWT,
  requireRoles(ROLE.SCHOOL_ADMIN),
  updateSchoolConfigValidator,
  validateMiddleware,
  asyncHandler((req, res) => schoolConfigController.updateConfig(req, res)),
);

export default schoolConfigRouter;

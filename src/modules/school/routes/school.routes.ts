/**
 * School route definitions: wires the SchoolController and its service
 * dependencies and exposes CRUD plus change-status endpoints. Each route
 * is guarded by JWT plus a per-route requireRoles check so the audience
 * is declared at the route level instead of via a role-prefixed parent.
 */
import { Router } from "express";

import logger from "../../../logger/winston.logger";
import asyncHandler from "../../../utils/async-handler";
import validateMiddleware from "../../../middlewares/validate.middleware";
import { verifyJWT } from "../../../middlewares/auth.middleware";
import { requireRoles } from "../../../middlewares/role.middleware";

import { ROLE } from "../../role/constants/role.constants";
import { schools } from "../schema/school.schema";
import { schoolConfigs } from "../schema/school-config.schema";
import SchoolService from "../services/school.service";
import SchoolConfigService from "../services/school-config.service";
import SchoolController from "../controllers/school.controller";
import {
  changeSchoolStatusValidator,
  createSchoolValidator,
  listSchoolsValidator,
  schoolIdParamValidator,
  updateSchoolValidator,
} from "../validators/school.validator";

const schoolService = new SchoolService(schools);
const schoolConfigService = new SchoolConfigService(schoolConfigs);
const schoolController = new SchoolController(
  schoolService,
  schoolConfigService,
  logger,
);

const schoolRouter: Router = Router();

schoolRouter.post(
  "/",
  verifyJWT,
  requireRoles(ROLE.SUPER_ADMIN),
  createSchoolValidator,
  validateMiddleware,
  asyncHandler((req, res) => schoolController.createSchool(req, res)),
);

schoolRouter.get(
  "/",
  verifyJWT,
  requireRoles(ROLE.SUPER_ADMIN, ROLE.SCHOOL_ADMIN),
  listSchoolsValidator,
  validateMiddleware,
  asyncHandler((req, res) => schoolController.listSchools(req, res)),
);

schoolRouter.get(
  "/:id",
  verifyJWT,
  requireRoles(ROLE.SUPER_ADMIN, ROLE.SCHOOL_ADMIN),
  schoolIdParamValidator,
  validateMiddleware,
  asyncHandler((req, res) => schoolController.getSchool(req, res)),
);

schoolRouter.patch(
  "/:id",
  verifyJWT,
  requireRoles(ROLE.SUPER_ADMIN, ROLE.SCHOOL_ADMIN),
  updateSchoolValidator,
  validateMiddleware,
  asyncHandler((req, res) => schoolController.updateSchool(req, res)),
);

schoolRouter.patch(
  "/:id/status",
  verifyJWT,
  requireRoles(ROLE.SUPER_ADMIN),
  changeSchoolStatusValidator,
  validateMiddleware,
  asyncHandler((req, res) => schoolController.changeStatus(req, res)),
);

export default schoolRouter;

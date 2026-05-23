/**
 * Teacher-scoped router: every endpoint mounted here is guarded by JWT
 * authentication and a role check that requires the caller to hold an
 * active teacher, class_teacher, or hod assignment in user_roles.
 * req.userRoles is populated by the guard so handlers can scope work
 * by schoolId or by the specific teaching role held.
 */
import { Router } from "express";

import { verifyJWT } from "../../../middlewares/auth.middleware";
import { requireRoles } from "../../../middlewares/role.middleware";
import { ROLE } from "../constants/role.constants";

const teacherRouter: Router = Router();

teacherRouter.use(
  verifyJWT,
  requireRoles(ROLE.TEACHER, ROLE.CLASS_TEACHER, ROLE.HOD),
);

export default teacherRouter;

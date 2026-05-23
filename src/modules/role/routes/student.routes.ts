/**
 * Student-scoped router: every endpoint mounted here is guarded by JWT
 * authentication and a role check that requires the caller to hold an
 * active student assignment in user_roles. req.userRoles is populated
 * by the guard so handlers can scope work by schoolId.
 */
import { Router } from "express";

import { verifyJWT } from "../../../middlewares/auth.middleware";
import { requireRoles } from "../../../middlewares/role.middleware";
import { ROLE } from "../constants/role.constants";

const studentRouter: Router = Router();

studentRouter.use(verifyJWT, requireRoles(ROLE.STUDENT));

export default studentRouter;

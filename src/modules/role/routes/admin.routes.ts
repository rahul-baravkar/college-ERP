/**
 * Admin-scoped router: every endpoint mounted here is guarded by JWT
 * authentication and a role check that requires the caller to hold an
 * active school_admin assignment in user_roles. req.userRoles is
 * populated by the guard so handlers can scope work by schoolId.
 */
import { Router } from "express";

import { verifyJWT } from "../../../middlewares/auth.middleware";
import { requireRoles } from "../../../middlewares/role.middleware";
import { ROLE } from "../constants/role.constants";

const adminRouter: Router = Router();

adminRouter.use(verifyJWT, requireRoles(ROLE.SCHOOL_ADMIN));

export default adminRouter;

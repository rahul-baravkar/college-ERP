/**
 * Super-admin-scoped router: every endpoint mounted here is guarded by
 * JWT authentication and a role check that requires the caller to hold
 * an active super_admin assignment in user_roles. Super-admin is a
 * system-level role and is not bound to a specific school.
 */
import { Router } from "express";

import { verifyJWT } from "../../../middlewares/auth.middleware";
import { requireRoles } from "../../../middlewares/role.middleware";
import { ROLE } from "../constants/role.constants";

const superAdminRouter: Router = Router();
superAdminRouter.use(verifyJWT, requireRoles(ROLE.SUPER_ADMIN));

export default superAdminRouter;

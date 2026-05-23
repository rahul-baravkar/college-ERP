/**
 * Role module type contracts: the RoleName and RoleStatus unions
 * derived from ROLE_NAMES and ROLE_STATUSES, plus UserRoleContext —
 * the per-request shape produced by the role authorization middleware.
 */
import { ROLE_NAMES, ROLE_STATUSES } from "../constants/role.constants";

export type RoleName = (typeof ROLE_NAMES)[number];
export type RoleStatus = (typeof ROLE_STATUSES)[number];

export interface UserRoleContext {
  userRoleId: string;
  roleId: string;
  name: RoleName;
  schoolId: string;
}

/**
 * User-profile module type contracts: the ProfileStatus union derived
 * from PROFILE_STATUSES.
 */
import { PROFILE_STATUSES } from "../constants/user-profile.constants";

export type ProfileStatus = (typeof PROFILE_STATUSES)[number];

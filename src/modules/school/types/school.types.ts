/**
 * School module type contracts: union types derived from the school
 * constants plus the request body interfaces consumed by the school
 * controller endpoints.
 */
import {
  BATCH_STATUSES,
  DEPARTMENT_STATUSES,
  DIVISION_STATUSES,
  SCHOOL_STATUSES,
  SCHOOL_TYPES,
  SEMESTER_STATUSES,
  SUB_DIVISION_STATUSES,
} from "../constants/school.constants";

export type SchoolType = (typeof SCHOOL_TYPES)[number];
export type SchoolStatus = (typeof SCHOOL_STATUSES)[number];
export type BatchStatus = (typeof BATCH_STATUSES)[number];
export type DepartmentStatus = (typeof DEPARTMENT_STATUSES)[number];
export type SemesterStatus = (typeof SEMESTER_STATUSES)[number];
export type DivisionStatus = (typeof DIVISION_STATUSES)[number];
export type SubDivisionStatus = (typeof SUB_DIVISION_STATUSES)[number];

export interface ISchoolConfigBody {
  logo?: string | null;
  logoDark?: string | null;
  favicon?: string | null;
  bannerImage?: string | null;
  primaryColor?: string | null;
  secondaryColor?: string | null;
  appName?: string | null;
  customDomain?: string | null;
  supportEmail?: string | null;
  supportPhone?: string | null;
  meta?: Record<string, unknown> | null;
}

export interface ICreateSchoolBody {
  name: string;
  code: string;
  type?: SchoolType;
  email?: string | null;
  phone?: string | null;
  website?: string | null;
  addressLine1?: string | null;
  addressLine2?: string | null;
  city?: string | null;
  state?: string | null;
  postalCode?: string | null;
  countryCode?: string | null;
  latitude?: string | null;
  longitude?: string | null;
  timezone?: string | null;
  affiliationNo?: string | null;
  foundedYear?: number | null;
  config?: ISchoolConfigBody;
}

export interface IUpdateSchoolBody {
  name?: string;
  type?: SchoolType;
  email?: string | null;
  phone?: string | null;
  website?: string | null;
  addressLine1?: string | null;
  addressLine2?: string | null;
  city?: string | null;
  state?: string | null;
  postalCode?: string | null;
  countryCode?: string | null;
  latitude?: string | null;
  longitude?: string | null;
  timezone?: string | null;
  affiliationNo?: string | null;
  foundedYear?: number | null;
  config?: ISchoolConfigBody;
}

export interface IChangeSchoolStatusBody {
  status: SchoolStatus;
}

export interface IListSchoolsQuery {
  page?: string;
  limit?: string;
  search?: string;
  status?: SchoolStatus;
  type?: SchoolType;
}

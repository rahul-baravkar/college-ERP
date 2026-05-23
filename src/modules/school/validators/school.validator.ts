/**
 * express-validator chains for the school endpoints: create, update,
 * change-status, single-school lookup, and the list query. Used by the
 * routes together with validateMiddleware to enforce request shape.
 */
import { body, param, query } from "express-validator";

import { SCHOOL_STATUSES, SCHOOL_TYPES } from "../constants/school.constants";

const optionalNullableString = (field: string, max?: number) => {
  const chain = body(field)
    .optional({ nullable: true, values: "falsy" })
    .isString()
    .withMessage(`${field} must be a string`);
  if (max)
    chain
      .isLength({ max })
      .withMessage(`${field} must be ${max} characters or fewer`);
  return chain;
};

const optionalConfigChains = [
  body("config").optional().isObject().withMessage("config must be an object"),
  body("config.logo").optional({ nullable: true, values: "falsy" }).isString(),
  body("config.logoDark")
    .optional({ nullable: true, values: "falsy" })
    .isString(),
  body("config.favicon")
    .optional({ nullable: true, values: "falsy" })
    .isString(),
  body("config.bannerImage")
    .optional({ nullable: true, values: "falsy" })
    .isString(),
  body("config.primaryColor")
    .optional({ nullable: true, values: "falsy" })
    .isString(),
  body("config.secondaryColor")
    .optional({ nullable: true, values: "falsy" })
    .isString(),
  body("config.appName")
    .optional({ nullable: true, values: "falsy" })
    .isString(),
  body("config.customDomain")
    .optional({ nullable: true, values: "falsy" })
    .isString(),
  body("config.supportEmail")
    .optional({ nullable: true, values: "falsy" })
    .isEmail()
    .withMessage("config.supportEmail must be a valid email"),
  body("config.supportPhone")
    .optional({ nullable: true, values: "falsy" })
    .isString(),
  body("config.meta")
    .optional({ nullable: true })
    .isObject()
    .withMessage("config.meta must be an object"),
];

export const createSchoolValidator = [
  body("name")
    .isString()
    .withMessage("name must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("name is required")
    .isLength({ max: 200 })
    .withMessage("name must be 200 characters or fewer"),
  body("code")
    .isString()
    .withMessage("code must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("code is required")
    .isLength({ max: 50 })
    .withMessage("code must be 50 characters or fewer"),
  body("type")
    .optional()
    .isIn(SCHOOL_TYPES as unknown as string[])
    .withMessage(`type must be one of: ${SCHOOL_TYPES.join(", ")}`),
  body("email")
    .optional({ nullable: true, values: "falsy" })
    .isEmail()
    .withMessage("email must be a valid email")
    .normalizeEmail(),
  optionalNullableString("phone", 20),
  optionalNullableString("website", 255),
  optionalNullableString("addressLine1", 255),
  optionalNullableString("addressLine2", 255),
  optionalNullableString("city", 100),
  optionalNullableString("state", 100),
  optionalNullableString("postalCode", 20),
  optionalNullableString("countryCode", 5),
  optionalNullableString("latitude"),
  optionalNullableString("longitude"),
  optionalNullableString("timezone", 64),
  optionalNullableString("affiliationNo", 100),
  body("foundedYear")
    .optional({ nullable: true, values: "falsy" })
    .isInt({ min: 1800, max: 9999 })
    .withMessage("foundedYear must be a valid year"),
  ...optionalConfigChains,
];

export const updateSchoolValidator = [
  param("id").isUUID().withMessage("id must be a valid UUID"),
  body("code").not().exists().withMessage("code cannot be updated"),
  body("name").optional().isString().trim().notEmpty().isLength({ max: 200 }),
  body("type")
    .optional()
    .isIn(SCHOOL_TYPES as unknown as string[])
    .withMessage(`type must be one of: ${SCHOOL_TYPES.join(", ")}`),
  body("email")
    .optional({ nullable: true, values: "falsy" })
    .isEmail()
    .withMessage("email must be a valid email")
    .normalizeEmail(),
  optionalNullableString("phone", 20),
  optionalNullableString("website", 255),
  optionalNullableString("addressLine1", 255),
  optionalNullableString("addressLine2", 255),
  optionalNullableString("city", 100),
  optionalNullableString("state", 100),
  optionalNullableString("postalCode", 20),
  optionalNullableString("countryCode", 5),
  optionalNullableString("latitude"),
  optionalNullableString("longitude"),
  optionalNullableString("timezone", 64),
  optionalNullableString("affiliationNo", 100),
  body("foundedYear")
    .optional({ nullable: true, values: "falsy" })
    .isInt({ min: 1800, max: 9999 })
    .withMessage("foundedYear must be a valid year"),
  ...optionalConfigChains,
];

export const changeSchoolStatusValidator = [
  param("id").isUUID().withMessage("id must be a valid UUID"),
  body("status")
    .isIn(SCHOOL_STATUSES as unknown as string[])
    .withMessage(`status must be one of: ${SCHOOL_STATUSES.join(", ")}`),
];

export const schoolIdParamValidator = [
  param("id").isUUID().withMessage("id must be a valid UUID"),
];

export const listSchoolsValidator = [
  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("page must be a positive integer"),
  query("limit")
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage("limit must be between 1 and 100"),
  query("search").optional().isString().trim(),
  query("status")
    .optional()
    .isIn(SCHOOL_STATUSES as unknown as string[])
    .withMessage(`status must be one of: ${SCHOOL_STATUSES.join(", ")}`),
  query("type")
    .optional()
    .isIn(SCHOOL_TYPES as unknown as string[])
    .withMessage(`type must be one of: ${SCHOOL_TYPES.join(", ")}`),
];

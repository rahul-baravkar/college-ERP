/**
 * express-validator chains for the dedicated school-config endpoints:
 * the schoolId param check shared by get/update, and the optional body
 * fields accepted by the update endpoint.
 */
import { body, param } from "express-validator";

const optionalNullableString = (field: string) =>
  body(field)
    .optional({ nullable: true, values: "falsy" })
    .isString()
    .withMessage(`${field} must be a string`);

export const schoolConfigSchoolIdParamValidator = [
  param("schoolId").isUUID().withMessage("schoolId must be a valid UUID"),
];

export const updateSchoolConfigValidator = [
  param("schoolId").isUUID().withMessage("schoolId must be a valid UUID"),
  optionalNullableString("logo"),
  optionalNullableString("logoDark"),
  optionalNullableString("favicon"),
  optionalNullableString("bannerImage"),
  optionalNullableString("primaryColor"),
  optionalNullableString("secondaryColor"),
  optionalNullableString("appName"),
  optionalNullableString("customDomain"),
  body("supportEmail")
    .optional({ nullable: true, values: "falsy" })
    .isEmail()
    .withMessage("supportEmail must be a valid email"),
  optionalNullableString("supportPhone"),
  body("meta")
    .optional({ nullable: true })
    .isObject()
    .withMessage("meta must be an object"),
];

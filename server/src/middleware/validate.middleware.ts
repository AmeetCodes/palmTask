import type { RequestHandler } from "express";
import type { ZodSchema } from "zod";
import { AppError } from "../errors/AppError";
import { ErrorCode, HttpStatus } from "../constants";

export const validate = (schema: ZodSchema): RequestHandler => (req, _res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const errors = result.error.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    }));
    return next(new AppError("Validation failed", HttpStatus.BAD_REQUEST, ErrorCode.VALIDATION_ERROR, errors));
  }
  req.body = result.data;
  next();
};

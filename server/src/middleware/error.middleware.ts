import { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import { AppError } from "../errors/AppError";
import { HttpStatus } from "../constants";
import { apiResponse } from "../types/api";
import { logger } from "../utils/logger";

export const errorHandler = (err: Error, _req: Request, res: Response, _next: NextFunction) => {
  logger.error({ err }, "Request failed");

  if (err instanceof AppError) {
    return res.status(err.statusCode).json(apiResponse(false, err.message, undefined, err.details));
  }

  if (err instanceof mongoose.Error.ValidationError) {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(HttpStatus.BAD_REQUEST).json(apiResponse(false, "Validation error", undefined, errors));
  }

  if (err instanceof mongoose.Error.CastError) {
    return res.status(HttpStatus.BAD_REQUEST).json(apiResponse(false, "Invalid ID"));
  }

  if ((err as any).code === 11000) {
    const field = Object.keys((err as any).keyPattern || {})[0] || "field";
    return res.status(HttpStatus.CONFLICT).json(apiResponse(false, `${field} already exists`));
  }

  return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json(apiResponse(false, "Internal server error"));
};
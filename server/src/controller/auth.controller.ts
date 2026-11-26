import { Request, Response, NextFunction } from "express";
import { registerUser, loginUser } from "../service/auth.service";
import { HttpStatus, ErrorCode } from "../constants";
import { apiResponse } from "../types/api";
import { AppError } from "../errors/AppError";

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, password, role } = req.body;
    const result = await registerUser(name, email, password, role);
    return res.status(HttpStatus.CREATED).json(apiResponse(true, "User registered successfully", result));
  } catch (error) {
    if (error instanceof Error && error.message === ErrorCode.USER_ALREADY_EXISTS) {
      return next(new AppError("User already exists", HttpStatus.CONFLICT, ErrorCode.USER_ALREADY_EXISTS));
    }
    next(error);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;
    const result = await loginUser(email, password);
    return res.status(HttpStatus.OK).json(apiResponse(true, "Login successful", result));
  } catch (error) {
    if (error instanceof Error && error.message === ErrorCode.INVALID_CREDENTIALS) {
      return next(new AppError("Invalid email or password", HttpStatus.UNAUTHORIZED, ErrorCode.INVALID_CREDENTIALS));
    }
    next(error);
  }
};
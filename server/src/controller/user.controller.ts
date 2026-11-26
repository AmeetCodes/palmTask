import { Request, Response, NextFunction } from "express";
import { getAllUsers, getUserById, createUser, updateUser, deleteUser, getTotalUsers } from "../service/user.service";
import { HttpStatus, ErrorCode } from "../constants";
import { apiResponse } from "../types/api";
import { AppError } from "../errors/AppError";

export const getUsers = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await getAllUsers();
    return res.status(HttpStatus.OK).json(apiResponse(true, "Users retrieved", { users }));
  } catch (error) { next(error); }
};

export const getUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await getUserById(req.params.id as string);
    if (!user) return next(new AppError("User not found", HttpStatus.NOT_FOUND, ErrorCode.NOT_FOUND));
    return res.status(HttpStatus.OK).json(apiResponse(true, "User retrieved", { user }));
  } catch (error) { next(error); }
};

export const createNewUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, password, role } = req.body;
    const user = await createUser(name, email, password, role);
    return res.status(HttpStatus.CREATED).json(apiResponse(true, "User created successfully", { user }));
  } catch (error) {
    if (error instanceof Error && error.message === ErrorCode.USER_ALREADY_EXISTS) {
      return next(new AppError("User already exists", HttpStatus.CONFLICT, ErrorCode.USER_ALREADY_EXISTS));
    }
    next(error);
  }
};

export const updateExistingUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await updateUser(req.params.id as string, req.body);
    if (!user) return next(new AppError("User not found", HttpStatus.NOT_FOUND, ErrorCode.NOT_FOUND));
    return res.status(HttpStatus.OK).json(apiResponse(true, "User updated successfully", { user }));
  } catch (error) { next(error); }
};

export const removeUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await deleteUser(req.params.id as string);
    if (!user) return next(new AppError("User not found", HttpStatus.NOT_FOUND, ErrorCode.NOT_FOUND));
    return res.status(HttpStatus.OK).json(apiResponse(true, "User deleted successfully", { deleted: true }));
  } catch (error) { next(error); }
};

export const getUsersCount = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const totalUsers = await getTotalUsers();
    return res.status(HttpStatus.OK).json(apiResponse(true, "User count retrieved", { totalUsers }));
  } catch (error) { next(error); }
};
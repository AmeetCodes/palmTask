import { Router } from "express";
import {
  getUsers,
  getUser,
  createNewUser,
  updateExistingUser,
  removeUser,
  getUsersCount,
} from "../controller/user.controller";
import { protect, AuthRequest } from "../middleware/auth.middleware";
import { adminOnly } from "../middleware/role.middleware";
import { validate } from "../middleware/validate.middleware";
import { createUserSchema, updateUserSchema } from "../validation/schemas";
import { objectIdSchema } from "../validation/schemas";
import { ZodError } from "zod";
import { AppError } from "../errors/AppError";
import { ErrorCode, HttpStatus } from "../constants";
import { apiResponse } from "../types/api";

const router = Router();

const validateObjectId = (req: any, res: any, next: any) => {
  const result = objectIdSchema.safeParse(req.params.id || req.params.userId);
  if (!result.success) {
    const errors = result.error.issues.map((issue) => issue.message);
    return res.status(HttpStatus.BAD_REQUEST).json(apiResponse(false, "Invalid ID", undefined, errors));
  }
  next();
};

router.get("/profile", protect, (req: AuthRequest, res) => {
  res.status(HttpStatus.OK).json(apiResponse(true, "Profile retrieved", { user: req.user }));
});

router.get("/", protect, getUsers);
router.get("/count", protect, getUsersCount);
router.get("/:id", protect, validateObjectId, getUser);

router.post("/", protect, adminOnly, validate(createUserSchema), createNewUser);
router.put("/:id", protect, adminOnly, validateObjectId, validate(updateUserSchema), updateExistingUser);
router.delete("/:id", protect, adminOnly, validateObjectId, removeUser);

export default router;
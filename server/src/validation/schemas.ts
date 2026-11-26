import { z } from "zod";
import { UserRole } from "../constants";

const passwordSchema = z.string().trim().min(8, "Password must be at least 8 characters").max(72);

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().toLowerCase().email(),
  password: passwordSchema,
  role: z.literal(UserRole.USER).optional().default(UserRole.USER),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1),
});

export const createUserSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().toLowerCase().email(),
  password: passwordSchema,
  role: z.enum([UserRole.USER, UserRole.ADMIN]).optional().default(UserRole.USER),
});

export const updateUserSchema = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  email: z.string().trim().toLowerCase().email().optional(),
  password: passwordSchema.optional(),
  role: z.enum([UserRole.USER, UserRole.ADMIN]).optional(),
}).refine((value) => Object.keys(value).length > 0, "At least one field is required");

export const objectIdSchema = z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid MongoDB ObjectId");

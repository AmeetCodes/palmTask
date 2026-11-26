import { Router } from "express";
import { chatHistory, totalChatCount } from "../controller/chat.controller";
import { protect } from "../middleware/auth.middleware";
import { objectIdSchema } from "../validation/schemas";
import { HttpStatus } from "../constants";
import { apiResponse } from "../types/api";

const router = Router();

const validateUserId = (req: any, res: any, next: any) => {
  const result = objectIdSchema.safeParse(req.params.userId);
  if (!result.success) {
    return res.status(HttpStatus.BAD_REQUEST).json(apiResponse(false, "Invalid target user ID", undefined, result.error.issues));
  }
  next();
};

router.get("/count", protect, totalChatCount);
router.get("/history/:userId", protect, validateUserId, chatHistory);

export default router;
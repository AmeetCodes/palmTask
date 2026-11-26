import { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import { getChatHistory, getTotalMessages } from "../service/chat.service";
import { AuthRequest } from "../middleware/auth.middleware";
import { HttpStatus } from "../constants";
import { apiResponse } from "../types/api";

export const chatHistory = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) return res.status(HttpStatus.UNAUTHORIZED).json(apiResponse(false, "Authentication required"));

    const targetUserId = req.params.userId as string;

    if (!mongoose.Types.ObjectId.isValid(targetUserId)) {
      return res.status(HttpStatus.BAD_REQUEST).json(apiResponse(false, "Invalid target user ID format. Must be a valid 24-character MongoDB ObjectId."));
    }

    const messages = await getChatHistory(req.user.userId, targetUserId);
    return res.status(HttpStatus.OK).json(apiResponse(true, "Chat history retrieved", { messages }));
  } catch (error) { next(error); }
};

export const totalChatCount = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const count = await getTotalMessages();
    return res.status(HttpStatus.OK).json(apiResponse(true, "Chat count retrieved", { totalChats: count }));
  } catch (error) { next(error); }
};
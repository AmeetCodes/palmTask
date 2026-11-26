import mongoose from "mongoose";
import { logger } from "../utils/logger";

export const connectDB = async (): Promise<void> => {
  const mongoURI = process.env.MONGO_URI;

  if (!mongoURI) {
    throw new Error("MONGO_URI is not defined in .env");
  }

  await mongoose.connect(mongoURI);
  logger.info("MongoDB connected");
};

export default connectDB;
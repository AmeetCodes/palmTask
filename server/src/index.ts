import express from "express";
import http from "http";
import cors from "cors";
import dotenv from "dotenv";
import { Server } from "socket.io";

import { connectDB } from "./config/db";
import { errorHandler } from "./middleware/error.middleware";
import authRouter from "./routes/auth.router";
import userRouter from "./routes/user.router";
import chatRouter from "./routes/chat.router";
import { initializeSocket } from "./socket/index";
import { logger } from "./utils/logger";
import { apiResponse } from "./types/api";
import { HttpStatus } from "./constants";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.status(HttpStatus.OK).json(apiResponse(true, "PalmTask Server API is running smoothly"));
});

app.get("/health", (_req, res) => {
  res.status(HttpStatus.OK).json(apiResponse(true, "Server is healthy", { status: "ok" }));
});

app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);
app.use("/api/chat", chatRouter);
app.use(errorHandler);

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] },
});

initializeSocket(io);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  server.listen(PORT, () => {
    logger.info({ port: PORT }, "Server started");
  });
});
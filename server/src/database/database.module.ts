import { Module, Logger, type OnModuleInit, type OnApplicationShutdown } from "@nestjs/common";
import mongoose from "mongoose";
import { redis } from "../config/redis.js";

@Module({})
export class DatabaseModule implements OnModuleInit, OnApplicationShutdown {
  private readonly logger = new Logger(DatabaseModule.name);

  async onModuleInit() {
    const uri = process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017/nivora";
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    this.logger.log(`MongoDB connected (${mongoose.connection.name})`);
    await redis.connect();
    this.logger.log("Redis connected");
  }

  async onApplicationShutdown() {
    if (redis.isOpen) redis.destroy();
    await mongoose.disconnect();
  }
}

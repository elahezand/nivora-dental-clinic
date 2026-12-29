import { AppError } from "../utils/app-error.js";
import type { CallHandler, ExecutionContext, NestInterceptor } from "@nestjs/common";
import type { Request, Response } from "express";
import multer, { MulterError } from "multer";
import { fileTypeFromBuffer } from "file-type";

export const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const images = new Set(["image/jpeg", "image/png", "image/webp"]);
const parser = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_IMAGE_SIZE, files: 1, fields: 10, fieldSize: 16384, parts: 12 },
});

export class UploadInterceptor implements NestInterceptor {
  constructor(private readonly field = "image") {}

  async intercept(context: ExecutionContext, next: CallHandler) {
    const http = context.switchToHttp();
    const req = http.getRequest<Request>();
    const res = http.getResponse<Response>();
    const parse = parser.single(this.field);
    await new Promise<void>((resolve, reject) => {
      parse(req, res, err => {
        if (!err) return resolve();
        reject(err instanceof MulterError ? err : new AppError("Invalid multipart upload", 400));
      });
    });
    if (!req.file) throw new AppError("Image required", 400);
    const type = await fileTypeFromBuffer(req.file.buffer).catch(() => undefined);
    if (!type || !images.has(type.mime) || type.mime !== req.file.mimetype) {
      throw new AppError("Expected a JPEG, PNG or WebP image", 415);
    }
    return next.handle();
  }
}

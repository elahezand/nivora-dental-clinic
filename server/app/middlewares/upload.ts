import { AppError } from "../utils/AppError.js";
import type { RequestHandler } from "express";
import multer, { MulterError } from "multer";
import { fileTypeFromBuffer } from "file-type";

export const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const images = new Set(["image/jpeg", "image/png", "image/webp"]);
const parser = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_IMAGE_SIZE, files: 1, fields: 10, fieldSize: 16384, parts: 12 },
});

export function upload(field = "image"): RequestHandler {
  const parse = parser.single(field);
  return async (req, res, next) => {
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
    next();
  };
}

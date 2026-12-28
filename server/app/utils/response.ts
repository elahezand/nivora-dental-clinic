import type { Response } from "express";

export function send<T>(res: Response, data: T) {
  res.json({ success: true, data });
}

export function sendMessage(res: Response, message: string) {
  res.json({ success: true, message });
}

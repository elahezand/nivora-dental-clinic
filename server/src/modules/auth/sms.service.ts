import { Injectable } from "@nestjs/common";
import { AppError } from "../../common/utils/app-error.js";

@Injectable()
export class SmsService {
  async sendCode(phone: string, code: string) {
    const { SMS_USER, SMS_PASS, SMS_PATTERN, SMS_FROM = "3000505" } = process.env;
    if (!SMS_USER || !SMS_PASS || !SMS_PATTERN) {
      throw new AppError("SMS provider is not configured", 503);
    }

    try {
      const response = await fetch("https://ippanel.com/api/select", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(8000),
        redirect: "error",
        body: JSON.stringify({
          op: "pattern", user: SMS_USER, pass: SMS_PASS, fromNum: SMS_FROM,
          toNum: phone, patternCode: SMS_PATTERN,
          inputData: [{ "verification-code": code }],
        }),
      });
      if (!response.ok) throw new Error();
      const result: unknown = await response.json();
      const accepted = Array.isArray(result)
        ? result[0] === 0 || result[0] === "0"
        : (typeof result === "number" || typeof result === "string") && /^[1-9]\d*$/.test(String(result));
      if (!accepted) throw new Error();
    } catch {
      throw new AppError("SMS delivery failed", 502);
    }
  }
}

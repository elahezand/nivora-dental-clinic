import { createHmac, randomInt, randomUUID } from "node:crypto";
import { Inject, Injectable } from "@nestjs/common";
import { redis } from "../../config/redis.js";
import { AppError } from "../../common/utils/app-error.js";
import { SmsService } from "./sms.service.js";

export const CODE_TTL_SEC = 120;
const MAX_ATTEMPTS = 5;

function digest(value: string) {
  const secret = process.env.OTP_SECRET;
  if (!secret || Buffer.byteLength(secret) < 32) throw new AppError("OTP secret not configured", 503);
  return createHmac("sha256", secret).update(value).digest("hex");
}

const otpKey = (phone: string) => "nivora:otp:" + digest("phone:" + phone);
const codeHash = (phone: string, code: string) => digest("code:" + phone + ":" + code);

async function run(script: string, key: string, ...args: string[]) {
  try {
    const result = await redis.eval(script, { keys: [key], arguments: args });
    if (typeof result !== "number") throw new Error();
    return result;
  } catch {
    throw new AppError("Login temporarily unavailable", 503);
  }
}

// Reserve the number while IPPanel is processing the request. A pending code cannot log in.
const reserve = `
  if redis.call("EXISTS", KEYS[1]) == 1 then
    return math.max(redis.call("TTL", KEYS[1]), 1)
  end
  redis.call("HSET", KEYS[1], "pending", ARGV[1])
  redis.call("EXPIRE", KEYS[1], 20)
  return 0
`;

const finish = `
  if redis.call("HGET", KEYS[1], "pending") ~= ARGV[1] then return 0 end
  if not ARGV[2] then return redis.call("DEL", KEYS[1]) end
  redis.call("HDEL", KEYS[1], "pending")
  redis.call("HSET", KEYS[1], "hash", ARGV[2], "attempts", 0)
  return redis.call("EXPIRE", KEYS[1], ARGV[3])
`;

// Compare, count attempts and consume the code in one Redis operation.
const consume = `
  local hash = redis.call("HGET", KEYS[1], "hash")
  if not hash then return -1 end
  if hash == ARGV[1] then
    redis.call("DEL", KEYS[1])
    return 1
  end
  if redis.call("HINCRBY", KEYS[1], "attempts", 1) >= tonumber(ARGV[2]) then
    redis.call("DEL", KEYS[1])
    return -2
  end
  return 0
`;

@Injectable()
export class OtpService {
  constructor(@Inject(SmsService) private readonly sms: SmsService) {}

  async send(phone: string) {
    const key = otpKey(phone);
    const id = randomUUID();
    const ttl = await run(reserve, key, id);
    if (ttl) throw new AppError("Try again after " + ttl + " seconds", 429);
    const code = String(randomInt(100000, 1000000));
    try {
      await this.sms.sendCode(phone, code);
    } catch (error) {
      await run(finish, key, id);
      throw error;
    }
    const saved = await run(finish, key, id, codeHash(phone, code), String(CODE_TTL_SEC));
    if (!saved) throw new AppError("Please request a new code", 503);
  }

  async verify(phone: string, code: string) {
    const result = await run(consume, otpKey(phone), codeHash(phone, code), String(MAX_ATTEMPTS));
    if (result === 1) return;
    const message = result === -1 ? "This code has expired. Ask for a new one."
      : result === -2 ? "Too many wrong codes. Ask for a new one." : "The code is not correct";
    throw new AppError(message, 400, { code: message });
  }
}

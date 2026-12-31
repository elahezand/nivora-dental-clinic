import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import test from "node:test";
import mongoose from "mongoose";
import User from "../src/modules/users/schemas/user.schema.js";
import Session from "../src/modules/auth/schemas/session.schema.js";
import { profileSchema } from "../src/modules/users/dto/profile.dto.js";
import { loginSchema, verifyOtpSchema } from "../src/modules/auth/dto/auth.dto.js";
import {
  issueSessionSchema, revokeSessionSchema, sessionTokenSchema,
} from "../src/modules/auth/dto/session.dto.js";

test("normalize phone numbers and reject unexpected login fields", () => {
  const valid = { phone: "+1 (212) 555-0146" };
  assert.equal(loginSchema.parse(valid).phone, "+12125550146");
  for (const fields of [
    {}, { phone: "invalid" }, { phone: { $ne: null } }, { ...valid, password: "secret" },
    { ...valid, role: "admin" }, { email: "test@example.org" },
  ]) {
    assert.equal(loginSchema.safeParse(fields).success, false);
  }
});

test("profile email is optional and validated when provided", () => {
  assert.deepEqual(profileSchema.parse({}), {});
  assert.equal(profileSchema.parse({ email: " Test@Example.org " }).email, "test@example.org");
  assert.equal(profileSchema.safeParse({ email: "invalid" }).success, false);
});

test("validate OTP format and preserve leading zeros", () => {
  const phone = "+12125550146";
  assert.equal(verifyOtpSchema.parse({ phone, code: "012345" }).code, "012345");
  for (const code of ["12345", "1234567", "12345a", 123456]) {
    assert.equal(verifyOtpSchema.safeParse({ phone, code }).success, false);
  }
});

test("validate session IDs, user agents and tokens", () => {
  const userId = new mongoose.Types.ObjectId();
  assert.equal(issueSessionSchema.parse({ userId, userAgent: " Browser " }).userAgent, "Browser");
  assert.equal(issueSessionSchema.safeParse({ userId: { $ne: null } }).success, false);
  assert.equal(revokeSessionSchema.safeParse({ userId, sessionId: "invalid" }).success, false);
  assert.equal(sessionTokenSchema.safeParse("invalid").success, false);
  assert.equal(sessionTokenSchema.safeParse("a".repeat(43)).success, false);
});

test("store separate device records and exclude hashes from public data", async t => {
  const dbName = "nivora_test_" + randomUUID();
  await mongoose.connect("mongodb://127.0.0.1:27017", { dbName, serverSelectionTimeoutMS: 5000 });
  t.after(async () => {
    try {
      if (mongoose.connection.name === dbName) await mongoose.connection.dropDatabase();
    } finally {
      await mongoose.disconnect();
    }
  });
  await Promise.all([User.init(), Session.init()]);
  const user = await User.create(loginSchema.parse({ phone: "+1 (212) 555-0146" }));
  await assert.rejects(User.create({ phone: "+12125550146" }), { code: 11000 });
  await assert.rejects(User.create({}), { name: "ValidationError" });

  const base = { user: user.id, expiresAt: new Date(Date.now() + 3600000) };
  const phone = await Session.create({
    ...base, tokenHash: "a".repeat(64),
    device: { type: "mobile", os: "iOS", browser: "Safari" },
  });
  await Session.create({
    ...base, tokenHash: "b".repeat(64),
    device: { type: "desktop", os: "Windows", browser: "Chrome" },
  });
  assert.equal(phone.toJSON().tokenHash, undefined);
  assert.equal((await Session.findById(phone.id).orFail()).tokenHash, undefined);
  assert.equal(await Session.countDocuments({ user: user.id }), 2);
});

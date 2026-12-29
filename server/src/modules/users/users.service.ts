import { Injectable } from "@nestjs/common";
import type { Types } from "mongoose";
import User, { type Role } from "./schemas/user.schema.js";

@Injectable()
export class UsersService {
  findById(id: string | Types.ObjectId) {
    return User.findById(id);
  }

  findOrCreate(phone: string, role: Role) {
    return User.findOneAndUpdate(
      { phone }, { $setOnInsert: { phone, role } },
      { upsert: true, returnDocument: "after" },
    ).orFail();
  }
}

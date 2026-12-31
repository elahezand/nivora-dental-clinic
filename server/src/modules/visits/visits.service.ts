import { Injectable } from "@nestjs/common";
import mongoose from "mongoose";
import type { VisitRequest } from "./visit.dto.js";

const Visit = mongoose.model("VisitRequest", new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, required: true, unique: true },
  doctor: { type: String, required: true },
  service: { type: String, required: true },
  day: { type: String, required: true },
  time: { type: String, required: true },
}, { timestamps: true }));

const fields = "doctor service day time -_id";

@Injectable()
export class VisitsService {
  get(user: string) {
    return Visit.findOne({ user }).select(fields).lean();
  }

  save(user: string, request: VisitRequest) {
    return Visit.findOneAndUpdate({ user }, { $set: request }, {
      upsert: true, returnDocument: "after", runValidators: true,
    }).select(fields).lean();
  }

  async cancel(user: string) {
    await Visit.deleteOne({ user });
  }
}

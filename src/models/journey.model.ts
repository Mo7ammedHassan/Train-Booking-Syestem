import mongoose, { Types } from "mongoose";
import { ITrain } from "./train.model";
export interface IJourney {
  number: string;
  from: string;
  to: string;
  price: number;
  trainId: Types.ObjectId | ITrain;
  hourStart: number;
  minuteStart: number;
  hourEnd: number;
  minuteEnd: number;
}
const journeySchema = new mongoose.Schema<IJourney>({
  number: {
    type: String,
  },
  from: {
    type: String,
    required: true,
  },
  to: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  trainId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Train",
    required: true,
  },
  hourStart: { type: Number, required: true },
  minuteStart: { type: Number, required: true },
  hourEnd: { type: Number, required: true },
  minuteEnd: { type: Number, required: true },
});

export const Journey = mongoose.model<IJourney>("Journey", journeySchema);

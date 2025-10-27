import mongoose, { ObjectId, Types } from "mongoose";
import { ITrain } from "./train.model";
export interface ITrailer{
  trainId: Types.ObjectId|ITrain;
  number: number;
  type: string;
  degree: number;
  seats:[{
  seatNumber: number;
}]
};
const trailerSchema = new mongoose.Schema<ITrailer>({
  trainId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Train",
    required: true,
  },
  number: {
    type: Number,
    required: true,
  },
  type: {
    type: String,
    required: true,
  },
  degree: {
    type: Number,
    required: true,
  },
  seats: [
    {
      seatNumber: { type: Number },
    },
  ],
});

export const Trailer = mongoose.model<ITrailer>("Trailer", trailerSchema);

import mongoose, { Types } from "mongoose";

export interface ITrain {
  _id: Types.ObjectId;
  trainNo: number;
  name: string;
  speed: number;  
  type: string;
}

const trainSchema = new mongoose.Schema<ITrain>({
  trainNo: {
    type: Number,
    required: true,
    unique:true
  },
  speed: {
    type: Number,
    required: true,
  },
  name: {
    type: String,
    required: true,
    unique:true
  },
  type: {
    type: String,
    required: true,
  },
});

export const Train = mongoose.model<ITrain>("Train", trainSchema);

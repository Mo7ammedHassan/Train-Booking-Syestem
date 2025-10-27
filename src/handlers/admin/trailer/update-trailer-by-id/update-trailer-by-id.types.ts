import { Types } from "mongoose";

export type TTrailerResponse = {
  trainNo: number;
  number: number;
  type: string;
  degree: number;
  numberSeats: number;
};

export type TTrailerRequest = {
  trainId?: Types.ObjectId;
  number?: number;
  type?: string;
  degree?: number;
};

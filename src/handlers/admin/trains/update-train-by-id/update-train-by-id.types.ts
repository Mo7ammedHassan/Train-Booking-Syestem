import { Types } from "mongoose";

export type UpdateTrainByIdRequest = {
  trainNo?: number;
  name?: string;
  speed?: number;
  type?: string;
};

export type UpdateTrainByIdResponse = {
  _id: Types.ObjectId;
  trainNo: number;
  name: string;
  speed: number;
  type: string;
};

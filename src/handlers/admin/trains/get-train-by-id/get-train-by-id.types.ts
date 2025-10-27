import { Types } from "mongoose";

export type IGetTrainByIdResponse = {
  _id: Types.ObjectId;
  trainNo: number;
  name: string;
  speed: number;
  type: string;
};

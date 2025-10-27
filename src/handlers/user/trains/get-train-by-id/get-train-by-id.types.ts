import { Types } from "mongoose";

export type IGetTrainByIdResponse = {
  trainNo: number;
  name: string;
  speed: number;
  type: string;
};

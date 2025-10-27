import { Types } from "mongoose";

export type IGetAllTrainsResponse = {
  _id:Types.ObjectId;
  trainNo: number;
  name: string;
  speed: number;
  type: string;
}[];

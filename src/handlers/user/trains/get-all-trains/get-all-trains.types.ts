import { Types } from "mongoose";

export type IGetAllTrainsResponse = {

  trainNo: number;
  name: string;
  speed: number;
  type: string;
}[];

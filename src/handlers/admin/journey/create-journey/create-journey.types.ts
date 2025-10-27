import { Types } from "mongoose";

export type TJourneyCreateResponse = {
  number: string;
  from: string;
  to: string;
  price: number;
  trainNo: number;
  startTime: string;
  endTime: string;
};

export type TJourneyCreateRequest = {
  number: string;
  from: string;
  to: string;
  price: number;
  trainId: Types.ObjectId;
  hourStart: number;
  minuteStart: number;
  hourEnd: number;
  minuteEnd: number;
};

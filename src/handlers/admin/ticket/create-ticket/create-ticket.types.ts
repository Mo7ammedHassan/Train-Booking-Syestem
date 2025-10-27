import { Types } from "mongoose";

export type TCreateTicketsForUserResponse = {
  trainNo: number;
  trailerNo: number;
  seatNumber: number;
  degree: number;
  type: string;
  startTime: string;
  endTime: string;
  from: string;
  to: string;
  journeyDate: string;
};

export type TCreateTicketsForUserRequest = {
  journeyId: Types.ObjectId;
  trailerId: Types.ObjectId;
  journeyDate: string;
  seatNumber: number;
};

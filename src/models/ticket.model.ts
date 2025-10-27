import mongoose, { Types } from "mongoose";
import { IJourney } from "./journey.model";
import { ITrailer } from "./trailer.model";

export interface ITicket {
  journeyId: Types.ObjectId | IJourney;
  userId: Types.ObjectId;
  trailerId:Types.ObjectId|ITrailer;
  seatNumber:number;
  createTime: Date;
  journeyDate:String;
}


const ticket = new mongoose.Schema<ITicket>({
  journeyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Journey",
    required: true,
  },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

  trailerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Trailer",
    required: true,
  },

  seatNumber: { type: Number, required: true },

  createTime:{type: Date},

  journeyDate:{
    type:String,
    required:true,
  }
});

export const Ticket = mongoose.model<ITicket>("Ticket", ticket);

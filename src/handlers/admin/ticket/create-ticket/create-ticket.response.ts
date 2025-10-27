import { IJourney } from "../../../../models/journey.model";
import { ITicket } from "../../../../models/ticket.model";
import { ITrailer } from "../../../../models/trailer.model";
import { ITrain } from "../../../../models/train.model";

export const ticketResponse = (
  Journey: IJourney,
  train: ITrain,
  trailer: ITrailer,
  seatNumber: number,
  journeyDate: string
) => {
  return {
    trainNo: train.trainNo,
    trailerNo: trailer.number,
    seatNumber: seatNumber,
    degree: trailer.degree,
    type: trailer.type,
    startTime: `${Journey.hourStart}:${Journey.minuteStart}`,
    endTime: `${Journey.hourEnd}:${Journey.minuteEnd}`,
    from: Journey.from,
    to: Journey.to,
    journeyDate: journeyDate,
  };
};

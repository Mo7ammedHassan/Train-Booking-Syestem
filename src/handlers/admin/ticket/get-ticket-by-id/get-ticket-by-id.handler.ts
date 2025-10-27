import { RequestHandler } from "express";
import { TGetAllTicketsByIdResponse } from "./get-ticket-by-id.types";
import { IJourney } from "../../../../models/journey.model";
import { ITrailer } from "../../../../models/trailer.model";
import { Ticket } from "../../../../models/ticket.model";

export const getTicketsById: RequestHandler<
  { id: string }
> = async (req, res) => {
  const id = req.params.id;
  const tickets = await Ticket.find({ userId: id })
    .populate<{ trailerId: ITrailer }>({
      path: "trailerId",
      populate: {
        path: "trainId",
        model: "Train",
      },
    })
    .populate<{ journeyId: IJourney }>("journeyId");
  console.log(
    tickets.map((t) => {
      t.journeyId;
    })
  );
  const response = tickets.map((ticket) => ({
    //from gpt
    trainNo: (ticket.trailerId as any).trainId.trainNo, // هتضطر تعمل cast أو تزبط النوع
    trailerNo: (ticket.trailerId as any).number,
    seatNumber: ticket.seatNumber,
    degree: (ticket.trailerId as any).degree,
    type: (ticket.trailerId as any).type,
    startTime: `${ticket.journeyId.hourStart}:${ticket.journeyId.minuteStart}`,
    endTime: `${ticket.journeyId.hourEnd}:${ticket.journeyId.minuteEnd}`,
    from: ticket.journeyId.from,
    to: ticket.journeyId.to,
  }));

  res.json(response);
};

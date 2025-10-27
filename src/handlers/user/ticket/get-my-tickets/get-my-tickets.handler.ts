import { RequestHandler } from "express";
import { Ticket } from "../../../../models/ticket.model";
import { ITrailer } from "../../../../models/trailer.model";
import { IJourney } from "../../../../models/journey.model";

export const getMyTickets: RequestHandler<
  { },
  TGetMyTicketsResponse
> = async (req, res) => {
  const id = req.user?.id;
  const tickets = await Ticket.find({ userId: id })
    .populate<{ trailerId: ITrailer }>({
      path: "trailerId",
      populate: {
        path: "trainId",
        model: "Train",
      },
    })
    .populate<{ journeyId: IJourney }>("journeyId");
  const response = tickets.map((ticket) => ({
    //from gpt
    trainNo: (ticket.trailerId as any).trainId.trainNo, // هتضطر تعمل cast أو تزبط النوع
    trailerNo: (ticket.trailerId as any).number,
    seatNumber: ticket.seatNumber,
    degree: (ticket.trailerId as any).degree,
    type: (ticket.trailerId as any).type,
       startTime: `${(ticket.journeyId as any).hourStart}:${(ticket.journeyId as any).minuteStart}`,
    endTime: `${(ticket.journeyId as any).hourEnd}:${(ticket.journeyId as any).minuteEnd}`,
    from: ticket.journeyId.from,
    to: ticket.journeyId.to,
  }));

  res.json(response);
};
import { ITicket } from "../../../../models/ticket.model";

export const ticketResponse = (tickets: ITicket[]) => {
  const response = tickets.map((ticket) => ({
    trainNo: (ticket.trailerId as any).trainId.trainNo, // هتضطر تعمل cast أو تزبط النوع
    trailerNo: (ticket.trailerId as any).number,
    seatNumber: ticket.seatNumber,
    degree: (ticket.trailerId as any).degree,
    type: (ticket.trailerId as any).type,
    startTime: `${(ticket.journeyId as any).hourStart}:${(ticket.journeyId as any).minuteStart}`,
    endTime: `${(ticket.journeyId as any).hourEnd}:${(ticket.journeyId as any).minuteEnd}`,
    from: (ticket.journeyId as any).from,
    to:(ticket.journeyId as any).to,
  }));
  return response;
};

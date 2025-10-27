import { RequestHandler } from "express";
import { Ticket } from "../../../../models/ticket.model";

export const deleteTicketById: RequestHandler<
  { id: string },
  { message: string }
> = async (req, res) => {
  const ticket = await Ticket.findByIdAndDelete(req.params.id);
  if (ticket) {
    res.json({ message: "Successful Delete" });
  } else res.json({ message: "Ticket Not Found" });
};

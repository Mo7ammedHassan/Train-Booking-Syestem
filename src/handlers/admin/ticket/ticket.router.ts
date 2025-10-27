import express from"express";
import isAuthenticated from "../../../middlewares/authentication";
import { createTicket } from "./create-ticket/create-ticket.handler";
import { validateCreateTicketsForUser } from "./create-ticket/create-ticket.validation";
import { getTicketsById } from "./get-ticket-by-id/get-ticket-by-id.handler";
import { getMyTickets } from "./get-my-tickets/get-my-tickets.handler";
import { deleteTicketById } from "./delete-ticket/delete-ticket.handler";

const ticketRouter = express.Router();

ticketRouter.use(isAuthenticated);

ticketRouter.post("/",validateCreateTicketsForUser,createTicket);

ticketRouter.get("/",getMyTickets);

ticketRouter.get("/:id",getTicketsById);


ticketRouter.delete("/:id",deleteTicketById);
export default ticketRouter;


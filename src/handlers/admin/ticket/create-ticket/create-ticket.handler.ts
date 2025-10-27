import { RequestHandler } from "express";
import { Journey } from "../../../../models/journey.model";
import { Trailer } from "../../../../models/trailer.model";
import {
  TCreateTicketsForUserRequest,
  TCreateTicketsForUserResponse,
} from "./create-ticket.types";
import { User } from "../../../../models/user.model";
import { Ticket } from "../../../../models/ticket.model";
import { ITrain } from "../../../../models/train.model";
import { ticketResponse } from "./create-ticket.response";

export const createTicket: RequestHandler<
  {},
  TCreateTicketsForUserResponse | { message: string },
  TCreateTicketsForUserRequest
> = async (req, res) => {
  try {
    const existingJourney = await Journey.findById(req.body.journeyId);
    if (existingJourney) {
      const existingTrailer = await Trailer.findById(
        req.body.trailerId
      ).populate<{
        trainId: ITrain;
      }>("trainId");

      if (existingTrailer) {
        const existingUser = await User.findById(req.user?.id);

        if (existingUser) {
          const busySeats = await Ticket.find({
            trailerId: req.body.trailerId,
            journeyDate: req.body.journeyDate,
          }).select("seatNumber -_id");
          const seatNumbers = busySeats.map((seat) => seat.seatNumber);
          console.log(busySeats);
          if (seatNumbers.includes(req.body.seatNumber)) {
            res.json({ message: "seat is busy" });
          } else {
            const ticket = new Ticket({ ...req.body, userId: req.user?.id });

            await ticket.save();
            res.json(
              ticketResponse(
                existingJourney,
                existingTrailer.trainId,
                existingTrailer,
                req.body.seatNumber,
                req.body.journeyDate
              )
            );
          }
        } else {
          res.json({ message: "User Not Existing" });
        }
      } else {
        res.json({ message: "Trailer Not Existing" });
      }
    } else {
      res.json({ message: "Journey Not Existing" });
    }
  } catch (err: any) {
    console.log({ message: err.message });
  }
};

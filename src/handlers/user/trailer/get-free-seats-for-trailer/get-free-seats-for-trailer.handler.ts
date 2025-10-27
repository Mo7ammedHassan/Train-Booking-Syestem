import { RequestHandler } from "express";
import { TGetAllTrailersResponse } from "./get-free-seats-for-trailer.types";
import { Trailer } from "../../../../models/trailer.model";
import { Ticket } from "../../../../models/ticket.model";

export const getFreeSeats: RequestHandler<
  { id: string },
  TGetAllTrailersResponse | { message: string },
  { journeyDate: string }
> = async (req, res) => {
  try {
    const id = req.params.id;

    const trailer = await Trailer.findById(id);
    if (!trailer) {
      return res.status(404).json({ message: "El3arabea msh mawgoda" });
    }

    const allSeats = trailer.seats;

    const busySeats = await Ticket.find({
      trailerId: id,
      journeyDate: req.body.journeyDate,
    }).select("seatNumber -_id");

    const seatNumbers: number[] = busySeats.map(
      (seat) => seat.seatNumber
    );

    const freeSeats= allSeats.filter(
      (seat) => !seatNumbers.includes(seat.seatNumber)
    );

    if (freeSeats.length > 0) {
      return res.json({
        numberOfFreeSeats: freeSeats.length,
        freeSeats: freeSeats,
      });
    } else {
      return res.json({ message: "sorry No Empty Seats" });
    }
  } catch (error) {
    console.error("Error in getFreeSeats:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

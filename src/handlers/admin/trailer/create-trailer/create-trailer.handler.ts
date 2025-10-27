import { RequestHandler } from "express";
import { TTrailerRequest, TTrailerResponse } from "./create-trailer.types";
import { Trailer } from "../../../../models/trailer.model";
import { Train } from "../../../../models/train.model";
import createSeats from "../../../../utils/create-seats";

export const createNewTrailer: RequestHandler<
  {},
  TTrailerResponse | { message: string },
  TTrailerRequest
> = async (req, res) => {
  const existingTrailer = await Trailer.findOne({ number: req.body.number });
  if (!existingTrailer) {
    const id = req.body.trainId;
    const train = await Train.findById(id);
    if (train) {
      const seats = createSeats(req.body.degree);

      const trailer = new Trailer({ ...req.body, seats });

      await trailer.save();

      res.json({
        trainNo: train.trainNo,
        number: trailer.number,
        type: trailer.type,
        degree: trailer.degree,
        numberSeats: trailer.seats.length,
      });
    } else {
      res.json({ message: "ana ta3ban we msh fady el2atr msh mawgod" });
    }
  } else {
    res.json({ message: "the car already exist" });
  }
};

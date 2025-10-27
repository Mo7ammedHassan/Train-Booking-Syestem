import { RequestHandler } from "express";
import { TTrailerRequest, TTrailerResponse } from "./update-trailer-by-id.types";
import { Trailer } from "../../../../models/trailer.model";
import { ITrain } from "../../../../models/train.model";
import { trailerResponse } from "./update-trailer-by-id.response";

export const updateTrailer: RequestHandler<
  { id: string },
  TTrailerResponse | { message: string },
  TTrailerRequest
> = async (req, res) => {
  const id = req.params.id;
  const trailer = await Trailer.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  }).populate<{ trainId: ITrain }>({
    path: "trainId",
    select: "trainNo",
  });
  const train = trailer?.trainId as ITrain;

  if (trailer) {
    res.status(200).json(trailerResponse(trailer,train));
  } else {
    res
      .status(404)
      .json({ message: "ya 3am enat 3ayzny 2a3adelk 3arabea msh mogoda" });
  }
};

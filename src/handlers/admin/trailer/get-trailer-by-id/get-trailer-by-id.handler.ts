import { RequestHandler } from "express";
import { TGetAllTrailersResponse } from "./get-trailer-by-id.types";
import { Trailer } from "../../../../models/trailer.model";
import { ITrain } from "../../../../models/train.model";

export const getTrailerById: RequestHandler<
  { id: string },
  TGetAllTrailersResponse | { message: string }
> = async (req, res) => {
  const id = req.params.id;
  const trailer = await Trailer.findById(id).populate<{ trainNo: ITrain }>({
    path: "trainId",
    select: "trainNo",
  });
  // const train =trailer?.trainId as unknown as ITrain;

  if (trailer) {
    res.status(200).json({
      trainNo: (trailer?.trainId as ITrain).trainNo,
      number: trailer.number,
      type: trailer.type,
      degree: trailer.degree,
      numberSeats: trailer.seats.length,
    });
  } else {
    res
      .status(404)
      .json({ message: "ya 3am enat 3ayzny 2geplak 3arabea msh mogoda" });
  }
};

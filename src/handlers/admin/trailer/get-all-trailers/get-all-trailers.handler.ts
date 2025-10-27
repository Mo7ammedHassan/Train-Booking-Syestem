import { RequestHandler } from "express";
import { TGetAllTrailersResponse } from "./get-all-trailers.types";
import { Trailer } from "../../../../models/trailer.model";
import { ITrain } from "../../../../models/train.model";

export const getAllTrailers: RequestHandler<
  {},
  TGetAllTrailersResponse
> = async (req, res) => {
  const trailers = await Trailer.find().populate<{ trainId: ITrain }>(
    "trainId"
  );

  const response = trailers.map((trailer) => ({
    trainNo: trailer.trainId.trainNo,
    number: trailer.number,
    type: trailer.type,
    degree: trailer.degree,
    seatNumber: trailer.seats.length,
  }));

  res.json(response);
};

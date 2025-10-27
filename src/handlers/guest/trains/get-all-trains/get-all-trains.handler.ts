import { RequestHandler } from "express";
import { IGetAllTrainsResponse } from "./get-all-trains.types";
import { Train } from "../../../../models/train.model";
import { map } from "./get-all-trains.response";

export const getAllTrains: RequestHandler<{}, IGetAllTrainsResponse> = async (
  req,
  res
) => {
  const trains = await Train.find();

  const response =map(trains);

  res.json(response);
}
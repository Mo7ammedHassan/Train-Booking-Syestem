import { RequestHandler } from "express";
import { TrainRequest, TrainResponse } from "./create-train.types";
import { Train } from "../../../../models/train.model";
import { trainResponse } from "./create-train.response";

export const createTrain: RequestHandler<
  {},
  TrainResponse,
  TrainRequest
> = async (req, res) => {
  const train = new Train(req.body);
  await train.save();
  res.status(201).json(trainResponse(train));
};
  
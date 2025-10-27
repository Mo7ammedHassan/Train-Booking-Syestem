import { RequestHandler } from "express";
import { Train } from "../../../../models/train.model";
import { Types } from "mongoose";

export const deleteTrainById: RequestHandler<{ id:string }> = async (
  req,
  res
) => {
  const id = req.params.id;
  const train = await Train.findByIdAndDelete(id);
  if (train) {
    res.status(200).json("Successful Deleted");
  } else {
    res.status(400).json("Ya Modier Batel 3abat El2atr mh mawogd 3shan 2amsa7oh");
  }
};

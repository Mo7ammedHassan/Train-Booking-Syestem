import { RequestHandler } from "express";
import { IGetTrainByIdResponse } from "./get-train-by-id.types";
import { Types } from "mongoose";
import { Train } from "../../../../models/train.model";
import { response } from "./get-train-by-id.response";

export const getTrainById: RequestHandler<{id:Types.ObjectId}, IGetTrainByIdResponse|{ message: string }> = async (req, res) => {
  const id =req.params.id
  const train = await Train.findById(id);
  if (train) {

  res.json(response(train));

  } else {
    res.status(400).json({message:"Yasta Batel 3abat El2atr mh mawogod"});
  }
};

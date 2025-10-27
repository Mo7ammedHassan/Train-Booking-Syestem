import { RequestHandler } from "express";
import { Types } from "mongoose";
import { UpdateTrainByIdRequest, UpdateTrainByIdResponse } from "./update-train-by-id.types";
import { Train } from "../../../../models/train.model";
import { response } from "./update-train-by-id.response";

export const updateTrainById: RequestHandler<{id:string}, UpdateTrainByIdResponse|{message:string},UpdateTrainByIdRequest> = async (req, res) => {
  const id = req.params.id;
  const train = await Train.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });
  if (train) {
    res.status(200).json(response(train));
  } else {
    res.status(400).json({message:"Yasta Batel 3abat El2atr mh mawogd"});
  }
  
};

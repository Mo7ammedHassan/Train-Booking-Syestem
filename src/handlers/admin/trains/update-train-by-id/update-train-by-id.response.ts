import { UpdateTrainByIdResponse } from "./update-train-by-id.types";

export const response = (train: UpdateTrainByIdResponse) => {
  return {
    _id: train._id,
    name: train.name,
    trainNo: train.trainNo,
    type: train.type,
    speed: train.speed,
  };
};

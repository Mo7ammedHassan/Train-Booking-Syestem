import { IGetTrainByIdResponse } from "./get-train-by-id.types";

export const response = (train: IGetTrainByIdResponse) => {
  return {
    _id: train._id,
    name: train.name,
    trainNo: train.trainNo,
    type: train.type,
    speed: train.speed,
  };
};

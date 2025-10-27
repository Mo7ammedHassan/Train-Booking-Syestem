import { ITrain } from "../../../../models/train.model";

export const trainResponse = (train: ITrain) => {
  return {
    _id: train._id.toString(),
    trainNo: train.trainNo,
    name: train.name,
    speed: train.speed,
    type: train.type,
  };
};

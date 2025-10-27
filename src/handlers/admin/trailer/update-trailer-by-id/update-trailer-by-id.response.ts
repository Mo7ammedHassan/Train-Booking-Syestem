import { ITrailer } from "../../../../models/trailer.model";
import { ITrain } from "../../../../models/train.model";

export const trailerResponse = (trailer: ITrailer, train: ITrain) => {
  return {
    trainNo: train.trainNo,
    number: trailer.number,
    type: trailer.type,
    degree: trailer.degree,
    numberSeats: trailer.seats.length,
  };
};

import { IJourney } from "../../../../models/journey.model";
import { ITrain } from "../../../../models/train.model";

export const journeyResponse = (journey:IJourney,train:ITrain) => {
  return {
    number:journey.number,
    from: journey.from,
    to: journey.to,
    price: journey.price,
    trainNo: train.trainNo,
    startTime: `${journey.hourStart}:${journey.minuteStart}`,
    endTime: `${journey.hourEnd}:${journey.minuteEnd}`,
  };
};

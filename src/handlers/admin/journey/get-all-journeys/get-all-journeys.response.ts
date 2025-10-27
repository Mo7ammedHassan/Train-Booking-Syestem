import { IJourney } from "../../../../models/journey.model";
import { ITrain } from "../../../../models/train.model";

export const journeyResponse = (journeys: IJourney[]) => {
  return journeys.map((journey) => ({
    number: journey.number,
    from: journey.from,
    to: journey.to,
    price: journey.price,
    trainNo: (journey.trainId as ITrain)?.trainNo ?? null,
    startTime: `${journey.hourStart}:${journey.minuteStart}`,
    endTime: `${journey.hourEnd}:${journey.minuteEnd}`,
  }));
};

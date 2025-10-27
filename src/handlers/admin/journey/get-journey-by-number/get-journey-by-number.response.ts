import { IJourney } from "../../../../models/journey.model";
export const journeyResponse = (journey:IJourney) => {
  return {
    number:journey.number,
    from: journey.from,
    to: journey.to,
    price: journey.price,
    trainNo:(journey.trainId as any).trainNo,
    startTime: `${journey.hourStart}:${journey.minuteStart}`,
    endTime: `${journey.hourEnd}:${journey.minuteEnd}`,
  };
};

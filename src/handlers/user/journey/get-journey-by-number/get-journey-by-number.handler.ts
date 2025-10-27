import { RequestHandler } from "express";
import { Journey } from "../../../../models/journey.model";
import { ITrain } from "../../../../models/train.model";
import { TJourneyResponse } from "./get-journey-by-number.types";
import { journeyResponse } from "./get-journey-by-number.response";

export const getJourneyByNumber: RequestHandler<
  { number: string },
  TJourneyResponse | { message: string }
> = async (req, res) => {
  const number = req.params.number;
  const journey = await Journey.findOne({number}).populate<{ trainId: ITrain }>({
    path: "trainId",
    select: "trainNo",
  });
  if (journey) {
    res.json(journeyResponse(journey));
  } else {
    res.json({ message: "journey Not Exist" });
  }
};
import { RequestHandler } from "express";
import { Journey } from "../../../../models/journey.model";
import { ITrain } from "../../../../models/train.model";
import { TJourneyResponse } from "./get-journey-by-Id.types";
import { journeyResponse } from "./get-journey-by-Id.response";

export const getJourneyById: RequestHandler<
  { id: string },
  TJourneyResponse | { message: string }
> = async (req, res) => {
  const id = req.params.id;
  const journey = await Journey.findById(id).populate<{ trainId: ITrain }>({
    path: "trainId",
    select: "trainNo",
  });
  if (journey) {
    res.json(journeyResponse(journey));
  } else {
    res.json({ message: "journey Not Exist" });
  }
};
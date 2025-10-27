import { RequestHandler } from "express";
import {
  TJourneyCreateRequest,
  TJourneyCreateResponse,
} from "./create-journey.types";
import { Train } from "../../../../models/train.model";
import { Journey } from "../../../../models/journey.model";
import { journeyResponse } from "./create-journey.response";

export const createJourney: RequestHandler<
  {},
  TJourneyCreateResponse | { message: string },
  TJourneyCreateRequest
> = async (req, res) => {
  const { trainId } = req.body;
  const train = await Train.findById(trainId);
  if (train) {
    const journey = await Journey.insertOne(req.body);
    await journey.save();
    res.json(journeyResponse(journey, train));
  } else {
    res.json({ message: "ana ta3ban we msh fady el2atr msh mawgod" });
  }
};

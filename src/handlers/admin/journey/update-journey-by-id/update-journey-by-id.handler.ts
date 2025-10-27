import { RequestHandler } from "express";
import {TJourneyRequest,TJourneyResponse,}from "./update-journey-by-id.types";
import { Journey } from "../../../../models/journey.model";
import { ITrain } from "../../../../models/train.model";
import { journeyResponse } from "./update-journey-by-id.response";
import { validationResult } from "express-validator";

export const updateJourney: RequestHandler<
  { id: string },
  TJourneyResponse | { message: string },
  TJourneyRequest
> = async (req, res) => {

  const journey = await Journey.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  }).populate<{ trainId: ITrain }>("trainId");
  if (journey) {
    await journey.save();
    res.json(journeyResponse(journey));
  } else {
    res.json({ message: "ana ta3ban we msh fady elre7la msh mawgod" });
  }
};

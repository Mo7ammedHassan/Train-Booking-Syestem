import { RequestHandler } from "express";
import { Journey } from "../../../../models/journey.model";

export const deleteJourneyById: RequestHandler<{
  id: string;
}> = async (req, res) => {
  const journey = await Journey.findByIdAndDelete(req.params.id);
  if (journey) {
    res.json({ message: "successful delete" });
  } else {
    res.json({ message: "ana ta3ban we msh fady elre7la msh mawgod" });
  }
};

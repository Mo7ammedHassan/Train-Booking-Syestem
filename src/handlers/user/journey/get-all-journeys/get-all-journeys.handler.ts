import { RequestHandler } from "express";
import { getAllJourneysRequestQuery, getAllJourneysResponse } from "./get-all-journeys.types";
import { IJourney, Journey } from "../../../../models/journey.model";
import { ITrain } from "../../../../models/train.model";
import { journeyResponse } from "./get-all-journeys.response";
import { Types } from "mongoose";

const getAllJourneys: RequestHandler<
  {},
  getAllJourneysResponse,
  {},
  getAllJourneysRequestQuery
> = async (req, res) => {
//   let journeys: IJourney[];
  //from GPT
    const filters: any = {};

  if (req.query.from) {
    filters.from = req.query.from;
  }

  if (req.query.to) {
    filters.to = req.query.to;
  }

  if (req.query.start) {
    filters.hourStart = {
      $gte: Number(req.query.start) - 1,
      $lte: Number(req.query.start) + 1,
    };
  }
    const journeys = await Journey.find(filters).populate<{
    trainId: ITrain;
  }>("trainId");

//   if (req.query) {
//     if (req.query.from && req.query.to && req.query.start) {
//       journeys = await Journey.find({
//         from: req.query.from,
//         to: req.query.to,
//         hourStart: { $gte: req.query.start - 1, $lte: req.query.start + 1 },
//       }).populate<{
//         trainId: ITrain;
//       }>({
//         path: "trainId",
//         select: "trainNo",
//       });
//     } 
    
//     else if (req.query.from) {
//       journeys = await Journey.find({
//         from: req.query.from,
//         to: req.query.to,
//       }).populate<{
//         trainId: ITrain;
//       }>({
//         path: "trainId",
//         select: "trainNo",
//       });
//     }
    
//     else if (req.query.from) {
//       journeys = await Journey.find({ from: req.query.from }).populate<{
//         trainId: ITrain;
//       }>({
//         path: "trainId",
//         select: "trainNo",
//       });
//     }
    
//   } else {
//     journeys = await Journey.find().populate<{ trainId: ITrain }>({
//       path: "trainId",
//       select: "trainNo",
//     });
//   }
  
console.log(journeys);
  res.json(journeyResponse(journeys));
};

export default getAllJourneys;

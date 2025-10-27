import express from "express";
import getAllJourneys from "./get-all-journeys/get-all-journeys.handler";
import { getJourneyById } from "./get-journey-by-Id/get-journey-by-Id.handler";

const journeyRouter = express.Router();

journeyRouter.get("/",getAllJourneys);

journeyRouter.get("/:id",getJourneyById);

export default journeyRouter;
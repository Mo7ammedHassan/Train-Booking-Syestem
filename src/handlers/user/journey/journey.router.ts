import express from "express";
import getAllJourneys from "./get-all-journeys/get-all-journeys.handler";
import { getJourneyById } from "./get-journey-by-Id/get-journey-by-Id.handler";
import { getJourneyByNumber } from "./get-journey-by-number/get-journey-by-number.handler";

const journeyRouter = express.Router();

journeyRouter.get("/",getAllJourneys);

journeyRouter.get("/:id",getJourneyById);

journeyRouter.get("/number/:number",getJourneyByNumber);

export default journeyRouter;
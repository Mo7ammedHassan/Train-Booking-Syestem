import express from "express";
import isAuthenticated from "../../../middlewares/authentication";
import { createJourney } from "./create-journey/create-journey.handler";
import { createJourneyValidation } from "./create-journey/create-journey.validation";
import { isAuthorized } from "../../../middlewares/isAuthorized";
import { Role } from "../../../models/user.model";
import getAllJourneys from "./get-all-journeys/get-all-journeys.handler";
import { getJourneyById } from "./get-journey-by-Id/get-journey-by-Id.handler";
import { getJourneyByNumber } from "./get-journey-by-number/get-journey-by-number.handler";
import { updateJourney } from "./update-journey-by-id/update-journey-by-id.handler";
import { deleteJourneyById } from "./delete-journey-by-id/delete-journey-by-id.handler";
import { validateJourneyUpdate } from "./update-journey-by-id/update-journey-by-id.validation";

const journeyRouter = express.Router();

journeyRouter.use(isAuthenticated);

journeyRouter.post("/",isAuthorized(Role.SuperAdmin,Role.Admin),createJourneyValidation,createJourney);

journeyRouter.get("/",getAllJourneys);

journeyRouter.get("/:id",getJourneyById);

journeyRouter.get("/number/:number",getJourneyByNumber);

journeyRouter.put("/:id",isAuthorized(Role.Admin,Role.SuperAdmin),validateJourneyUpdate,updateJourney);

journeyRouter.delete("/:id",isAuthorized(Role.Admin,Role.SuperAdmin),deleteJourneyById);

export default journeyRouter;
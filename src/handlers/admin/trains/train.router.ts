import express from "express";
import { createTrain } from "./create-train/create-train.handler";
import { createTrainValidation } from "./create-train/create-train.validation";
import isAuthenticated from "../../../middlewares/authentication";
import { Role } from "../../../models/user.model";
import { isAuthorized } from "../../../middlewares/isAuthorized";
import { getAllTrains } from "./get-all-trains/get-all-trains.handler";
import { getTrainById } from "./get-train-by-id/get-train-by-id.handler";
import { updateTrainById } from "./update-train-by-id/update-train-by-id.handler";
import { updateTrainValidation } from "./update-train-by-id/update-train-by-id.validation";
import { deleteTrainById } from "./delete-train-by-id/delete-train-by-id.handler";

const trainRouter = express.Router();

trainRouter.use(isAuthenticated);

trainRouter.post("/",isAuthorized(Role.Admin,Role.SuperAdmin) ,createTrainValidation, createTrain);

trainRouter.get("/",getAllTrains);

trainRouter.get("/:id",getTrainById);

trainRouter.put("/:id",isAuthorized(Role.Admin,Role.SuperAdmin),updateTrainValidation,updateTrainById);

trainRouter.delete("/:id",isAuthorized(Role.Admin,Role.SuperAdmin),deleteTrainById);

export default trainRouter;
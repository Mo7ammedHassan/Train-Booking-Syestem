import express from "express";
import { getAllTrains } from "./get-all-trains/get-all-trains.handler";
import { getTrainById } from "./get-train-by-id/get-train-by-id.handler";

const trainRouter = express.Router();

trainRouter.get("/",getAllTrains);

trainRouter.get("/:id",getTrainById);

export default trainRouter;
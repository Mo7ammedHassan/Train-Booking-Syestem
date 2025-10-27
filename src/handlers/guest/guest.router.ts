import express from "express";
import journeyRouter from "./journey/journey.router";
import trainRouter from "./trains/train.router";

const guest = express.Router();

guest.use("/train", trainRouter);

guest.use("/journey", journeyRouter);

export default guest;
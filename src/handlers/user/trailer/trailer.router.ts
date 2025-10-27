import express from "express";

import { getTrailerById } from "./get-trailer-by-id/get-trailer-by-id.handler";

import { getFreeSeats } from "./get-free-seats-for-trailer/get-free-seats-for-trailer.handler";

const trailerRouter = express.Router();

trailerRouter.get("/:id",getTrailerById);

trailerRouter.get("/free-seats/:id",getFreeSeats);

export default trailerRouter;
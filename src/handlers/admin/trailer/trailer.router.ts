import express from "express";
import isAuthenticated from "../../../middlewares/authentication";
import { createNewTrailer } from "./create-trailer/create-trailer.handler";
import { validateTrailer } from "./create-trailer/create-trailer.validation";
import { isAuthorized } from "../../../middlewares/isAuthorized";
import { Role } from "../../../models/user.model";
import { getTrailerById } from "./get-trailer-by-id/get-trailer-by-id.handler";
import { getAllTrailers } from "./get-all-trailers/get-all-trailers.handler";
import { updateTrailer } from "./update-trailer-by-id/update-trailer-by-id.handler";
import { trailerValidation } from "./update-trailer-by-id/update-trailer-by-id.validation";
import { deleteTrailerById } from "./delete-trailer-by-id/delete-trailer-by-id.handler";
import { getFreeSeats } from "./get-free-seats-for-trailer/get-free-seats-for-trailer.handler";

const trailerRouter = express.Router();

trailerRouter.post("/",validateTrailer,createNewTrailer);

trailerRouter.get("/:id",getTrailerById);

trailerRouter.put("/:id",trailerValidation,updateTrailer);

trailerRouter.delete("/:id",deleteTrailerById);

trailerRouter.get("/free-seats/:id",getFreeSeats);

trailerRouter.get("/",getAllTrailers);




export default trailerRouter;
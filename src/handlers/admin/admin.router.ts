import express from "express";
import trainRouter from "./trains/train.router";
import journeyRouter from "./journey/journey.router";
import ticketRouter from "./ticket/ticket.router";
import trailerRouter from "./trailer/trailer.router";
import isAuthenticated from "../../middlewares/authentication";
import { isAuthorized } from "../../middlewares/isAuthorized";
import { Role } from "../../models/user.model";

const admin = express.Router();

admin.use(isAuthenticated,isAuthorized(Role.Admin));

admin.use("/api/train", trainRouter);

admin.use("/api/journey", journeyRouter);

admin.use("/api/ticket",ticketRouter);

admin.use("/api/trailer",trailerRouter);

export default admin;
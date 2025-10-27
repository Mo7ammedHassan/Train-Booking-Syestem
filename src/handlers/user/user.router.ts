import express from "express";
import trainRouter from "./trains/train.router";
import journeyRouter from "./journey/journey.router";
import ticketRouter from "./ticket/ticket.router";
import trailerRouter from "./trailer/trailer.router";
import isAuthenticated from "../../middlewares/authentication";
import { isAuthorized } from "../../middlewares/isAuthorized";
import { Role } from "../../models/user.model";

const user = express.Router();

user.use(isAuthenticated,isAuthorized(Role.User));

user.use("/api/train", trainRouter);

user.use("/api/journey", journeyRouter);

user.use("/api/ticket",ticketRouter);

user.use("/api/trailer",trailerRouter);

export default user;
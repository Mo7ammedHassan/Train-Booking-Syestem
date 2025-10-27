import { body } from "express-validator";

export const validateCreateTicketsForUser = [
  body("journeyId")
    .notEmpty()
    .withMessage("Journey ID is required")
    .isMongoId()
    .withMessage("Journey ID must be a valid Mongo ObjectId"),

  body("trailerId")
    .notEmpty()
    .withMessage("Trailer ID is required")
    .isMongoId()
    .withMessage("Trailer ID must be a valid Mongo ObjectId"),

  body("journeyDate")
    .notEmpty()
    .withMessage("Journey date is required")
    .isISO8601()
    .withMessage("Journey date must be a valid date (ISO8601)"),

  body("seatNumber")
    .notEmpty()
    .withMessage("Seat number is required")
    .isInt({ min: 1 })
    .withMessage("Seat number must be a positive integer"),
];

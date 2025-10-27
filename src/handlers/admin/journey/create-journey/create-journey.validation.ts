import { body } from "express-validator";
import mongoose from "mongoose";

export const createJourneyValidation = [
  body("number")
    .notEmpty()
    .withMessage("Journey number is required")
    .isString()
    .withMessage("Journey number must be a string")
    .trim(),

  body("from")
    .notEmpty()
    .withMessage("From station is required")
    .isString()
    .withMessage("From station must be a string"),

  body("to")
    .notEmpty()
    .withMessage("To station is required")
    .isString()
    .withMessage("To station must be a string"),

  body("price")
    .notEmpty()
    .withMessage("Price is required")
    .isFloat({ min: 1 })
    .withMessage("Price must be a positive number"),

  body("trainId")
    .notEmpty()
    .withMessage("trainId is required")
    .custom((value) => mongoose.Types.ObjectId.isValid(value))
    .withMessage("trainId must be a valid ObjectId"),

  body("hourStart")
    .notEmpty()
    .withMessage("hourStart is required")
    .isInt({ min: 0, max: 23 })
    .withMessage("hourStart must be between 0 and 23"),

  body("minuteStart")
    .notEmpty()
    .withMessage("minuteStart is required")
    .isInt({ min: 0, max: 59 })
    .withMessage("minuteStart must be between 0 and 59"),

  body("hourEnd")
    .notEmpty()
    .withMessage("hourEnd is required")
    .isInt({ min: 0, max: 23 })
    .withMessage("hourEnd must be between 0 and 23"),

  body("minuteEnd")
    .notEmpty()
    .withMessage("minuteEnd is required")
    .isInt({ min: 0, max: 59 })
    .withMessage("minuteEnd must be between 0 and 59"),
];

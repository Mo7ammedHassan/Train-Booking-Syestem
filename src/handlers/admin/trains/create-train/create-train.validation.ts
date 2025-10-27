import { body } from "express-validator";

export const createTrainValidation = [
  body("trainNo")
    .isInt({ min: 1 })
    .withMessage("Train number must be a positive integer"),

  body("name")
    .isString()
    .isLength({ min: 2, max: 50 })
    .withMessage("Train name must be between 2 and 50 characters"),

  body("speed")
    .isFloat({ min: 40, max: 300 })
    .withMessage("Speed must be a number between 40 and 300"),

  body("type")
    .isIn(["Express", "Local", "Sleeper"])
    .withMessage("Type must be one of: Express, Local, Sleeper"),
];
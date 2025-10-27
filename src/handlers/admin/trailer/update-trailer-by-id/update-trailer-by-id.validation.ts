import { body } from "express-validator";

export const trailerValidation = [
  body("trainId")
    .optional()
    .isMongoId()
    .withMessage("Train ID must be a valid MongoId"),

  body("number")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Number must be a positive integer"),

  body("type")
    .optional()
    .isString()
    .withMessage("Type must be a string")
    .trim()
    .notEmpty()
    .withMessage("Type cannot be empty"),

  body("degree")
    .optional()
    .isInt({ min: 1, max: 5 })
    .withMessage("Degree must be between 1 and 5"),
];

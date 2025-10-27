import { body } from "express-validator";

export const validateTrailer = [
  body("trainId")
    .notEmpty()
    .withMessage("Train ID is required")
    .isMongoId()
    .withMessage("Train ID must be a valid Mongo ObjectId"),

  body("number")
    .notEmpty()
    .withMessage("Trailer number is required")
    .isInt({ min: 1 })
    .withMessage("Trailer number must be a positive integer"),

  body("type")
    .notEmpty()
    .withMessage("Type is required")
    .isString()
    .withMessage("Type must be a string"),

  body("degree")
    .notEmpty()
    .withMessage("Degree is required")
    .isInt({ min: 1 })
    .withMessage("Degree must be a positive integer"),
];

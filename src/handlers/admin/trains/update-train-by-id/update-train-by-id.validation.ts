import { body } from "express-validator";

export const updateTrainValidation = [
  body("trainNo")
    .optional()
    .isInt({ min: 1 })
    .withMessage("trainNo must be a positive integer"),

  body("name")
    .optional()
    .notEmpty()
    .withMessage("name cannot be empty")
    .isString()
    .withMessage("name must be a string"),

  body("speed")
    .optional()
    .isFloat({ min: 1 })
    .withMessage("speed must be a positive number"),

  body("type")
    .optional()
    .notEmpty()
    .withMessage("type cannot be empty")
    .isString()
    .withMessage("type must be a string"),
];

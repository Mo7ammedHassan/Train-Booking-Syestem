import { body } from "express-validator";

export const validateJourneyUpdate = [
  body("number")
    .optional()
    .isString().withMessage("Journey number must be a string"),

  body("trainId")
    .optional()
    .isMongoId().withMessage("Train ID must be a valid Mongo ObjectId"),

  body("from").optional().isString(),
  body("to").optional().isString(),
  body("price").optional().isFloat({ gt: 0 }),
  body("hourStart").optional().isInt({ min: 0, max: 23 }),
  body("minuteStart").optional().isInt({ min: 0, max: 59 }),
  body("hourEnd").optional().isInt({ min: 0, max: 23 }),
  body("minuteEnd").optional().isInt({ min: 0, max: 59 }),
];
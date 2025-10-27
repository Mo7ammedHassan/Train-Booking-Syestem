import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT;
const DB_NAME = process.env.DB_NAME;
const SECRET_KEY_JWT = process.env.SECRET_KEY_JWT;
const EMAIL_USER = process.env.EMAIL_USER;
const EMAIL_PASS = process.env.EMAIL_PASS;
const MONGO_URL = process.env.MONGO_URL;
const DB_URL = `${MONGO_URL}/${DB_NAME}`;

export const environment = {
  PORT,
  DB_NAME,
  EMAIL_PASS,
  EMAIL_USER,
  SECRET_KEY_JWT,
  MONGO_URL,
  DB_URL,
};

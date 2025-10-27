import jwt from "jsonwebtoken";
import { environment } from "../config/environment";

export const createToken = (payload: any) => {
  return jwt.sign(payload, environment.SECRET_KEY_JWT!, {
    expiresIn: "1d",
  });
};

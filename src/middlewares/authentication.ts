import jwt from "jsonwebtoken";
import { Request, RequestHandler } from "express";
import { UserToken } from "../interfaces/user-token.interface";
import { environment } from "../config/environment";

const isAuthenticated: RequestHandler = (req, res, next) => {

  const { token } = req.cookies;
  if (!token) { 
    res.status(401).json({ message: "Unauthorized" });
    return;
  }


  try {
    req.user = <UserToken>jwt.verify(token,environment.SECRET_KEY_JWT!);
    next();
  } catch (error) {
    res.status(401).json({ message: "Unauthorized, please login" });
  }
};
export default isAuthenticated;
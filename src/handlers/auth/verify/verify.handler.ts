// import { RequestHandler } from "express";
// import { User } from "../../../models/user.model";

import { RequestHandler } from "express";
import { User } from "../../../models/user.model";
import jwt from "jsonwebtoken";
import { environment } from "../../../config/environment";
export const verifyEmail: RequestHandler<
  { email: string; token: string },
  { message: string }
> = async (req, res) => {
  const email = req.params.email;
  const token = req.params.token;
  const user = await User.findOne({ email });
  jwt.verify(token,environment.SECRET_KEY_JWT!);
  if (!user) {
    return res.json({ message: "user Not found" });
  }
  if (user.isEmailVerified) {
    res.status(400).json({ message: "email already verified" });
    return;
  } else {
    user.isEmailVerified = true;
    await user.save();
    res.json({ message: "email verified successfully" });
  }
};

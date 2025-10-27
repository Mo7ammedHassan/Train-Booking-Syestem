import { RequestHandler } from "express";
import { TLoginRequest, TLoginResponse } from "./login.types";
import { User } from "../../../models/user.model";
import { createToken } from "../../../services/create-token";
import bcrypt from "bcrypt";
import { responseLogin } from "./login.response";
const login: RequestHandler<
  {},
  TLoginResponse | { message: string },
  TLoginRequest
> = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
    res.json({ message: "wrong email or password" });
  } else {
    const token = createToken({
      id: user._id,
      role: user.role,
      email: user.email,
    });

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24 * 2,
    });

    res.json(responseLogin(user));
  }
};

export default login;

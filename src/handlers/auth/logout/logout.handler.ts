import { RequestHandler } from "express";

export const logout: RequestHandler<{},{message:string}> = async (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logout successful" });
};

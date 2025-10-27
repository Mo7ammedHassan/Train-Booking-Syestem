import {  RequestHandler} from "express";
import bcrypt from "bcrypt";
import { User } from "../../../models/user.model";
import { createToken } from "../../../services/create-token";
export const resetPassword: RequestHandler<
  {},
  { message: string },
  { oldPassword: string; newPassword: string,email:string }
> = async (req, res) => {
    const { oldPassword, newPassword ,email} = req.body;

    const user = await User.findOne({email});

    console.log(email);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Old password is incorrect" });
    }

    user.password = await bcrypt.hash(newPassword, 15);
    await user.save();

    const token = createToken({ id: user._id });

    res.status(200).json({
      message: "Password reset successfully",
    });

};

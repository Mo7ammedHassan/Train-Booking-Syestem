import { RequestHandler } from "express";
// import { sendEmailVerificationLink } from "../../../services/email.service";
import crypto from "crypto";
import { User } from "../../../models/user.model";
import { emailForgetPassword } from "../../../services/email-reset-password.service";

export const forgetPassword: RequestHandler = async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  const resetCode = Math.floor(100000 + Math.random() * 900000).toString();
  const hashResetCode = crypto
    .createHash("sha256")
    .update(resetCode)
    .digest("hex");

  user.passwordResetCode = hashResetCode;
  user.resetPasswordExpire = Date.now() + 10 * 60 * 1000; // 30 minutes from now
  user.isPasswordVerified = false;

  emailForgetPassword(req.cookies.token, resetCode);

  await user.save();

  res
    .status(200)
    .json({
      message:
        "Password forget successfully, please check your email for verification link",
    });
};

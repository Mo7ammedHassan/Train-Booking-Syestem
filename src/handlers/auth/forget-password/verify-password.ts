import { RequestHandler } from "express";
// import { sendEmailVerificationLink } from "../../../services/email.service";
import crypto from "crypto";
import { User } from "../../../models/user.model";


export const verifyPassword: RequestHandler = async (req, res) => {
    
    const hashResetCode = crypto.createHash("sha256")
        .update(req.body.resetCode)
        .digest("hex");
    console.log(Date.now());
    
    const user = await User.findOne({ passwordResetCode: hashResetCode , resetPasswordExpire: { $gt: Date.now() } });
    if (!user) {
        return res.status(404).json({ message: "Invalid or expired reset code" });
    }
    user.isPasswordVerified = true;
    await user.save();
    res.status(200).json({ message: "Password verify successfully, you can now set a new password" });
}

import { RequestHandler } from "express";
import { User } from "../../../models/user.model";
import bcrypt from "bcrypt";
export const resetForgetPassword: RequestHandler<{},{message:string},{email:string,newPassword:string}> = async (req, res) => {
    const user = await User.findOne({ email: req.body.email });
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
    if (!user.isPasswordVerified) {
        return res.status(400).json({ message: "Password not verified, please verify your password first" });
    }
    console.log("Resetting password for user:", user.email);
    user.password = await bcrypt.hash(req.body.newPassword, 15);
    user.passwordResetCode = undefined; // Clear the reset code
    user.resetPasswordExpire = undefined; // Clear the expiration time
    user.isPasswordVerified = false; // Reset the verification status
    await user.save();
    // const token = createToken({ id: user._id });
    // console.log("Password reset for user:", user.email);
    // res.status(200).json({ message: "Password reset successfully", token });
    res.status(200).json({ message: "Password reset successfully, you can now login with your new password" });
}
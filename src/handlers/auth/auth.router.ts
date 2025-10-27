import express from "express";
import login from "./login/login..handler";
import multer from "multer";
import register from "./register/register.handler";
import { storage } from "../../middlewares/storage-multer";
import { registerValidation } from "./register/register.validation";
import { loginValidation } from "./login/login.validation";
import { logout } from "./logout/logout.handler";
import { verifyEmail } from "./verify/verify.handler";
import { forgetPassword } from "./forget-password/forget-password";
import { verifyPassword } from "./forget-password/verify-password";
import { resetForgetPassword } from "./forget-password/reset-password";
import { resetPassword } from "./reset-password/reset-password.handler";
export const authRouter = express.Router();
authRouter.post("/login",loginValidation,login);

authRouter.post("/register",registerValidation,multer({storage:storage}).single("userImage"),register);

authRouter.get("/logout",logout);

authRouter.get("/verify/:email/:token",verifyEmail);

authRouter.post("/forget-password",forgetPassword);

authRouter.post("/verify-password",verifyPassword);

authRouter.post("/reset-forget-password",resetForgetPassword);

authRouter.post("/reset-password",resetPassword);







import { environment } from "../config/environment";
import { UserToken } from "../interfaces/user-token.interface";
import jwt from "jsonwebtoken";
import { sendEmail } from "./email.service";
import fs from "fs/promises";
export async function emailForgetPassword(token: any,password:string) {
  const decoded = <UserToken>jwt.verify(token, environment.SECRET_KEY_JWT!);
  // if(decoded.email)

  let emailTemplate = await fs.readFile(
    "./src/templates/email-forget-password.html",
    "utf-8"
  );
emailTemplate=emailTemplate.replace("{{RESET_CODE}}",password);
  console.log(decoded.email);
  await sendEmail({
    to: decoded.email,
    subject: "email verify",
    message: `Reset Code`,
    html:emailTemplate,
  });
}
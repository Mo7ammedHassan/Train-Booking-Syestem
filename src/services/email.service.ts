import nodemailer from "nodemailer";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import { UserToken } from "../interfaces/user-token.interface";
import fs from "fs/promises";
import { environment } from "../config/environment";
dotenv.config();
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: environment.EMAIL_USER,
    pass: environment.EMAIL_PASS,
  },
});
export async function sendEmail(options: {
  to: string;
  subject: string;
  message: string;
  html:string;
}) {
  const sentEmail = await transporter.sendMail({
    from: environment.EMAIL_USER!,
    ...options,
  });
  console.log("sended email");
}

async function emailVerification(token: any) {
  const decoded = <UserToken>jwt.verify(token, environment.SECRET_KEY_JWT!);
  // if(decoded.email)
  const url = `http://localhost:5000/api/auth/verifay/${decoded.email}/${token}`;

  let emailTemplate = await fs.readFile(
    "./src/templates/email.template.html",
    "utf-8"
  );
  emailTemplate=emailTemplate.replace("{url}",url);

  console.log(decoded.email);
  await sendEmail({
    to: decoded.email,
    subject: "email verify",
    message: ` verify email ${url}`,
    html:emailTemplate,
  });
}

export { emailVerification };

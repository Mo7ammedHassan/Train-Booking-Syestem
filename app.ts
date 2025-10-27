import express, { NextFunction, Request, Response } from "express";
import { authRouter } from "./src/handlers/auth/auth.router";
import { environment } from "./src/config/environment";
import { dbConnect } from "./src/config/db.config";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import compression from "compression";
import admin from "./src/handlers/admin/admin.router";
import user from "./src/handlers/user/user.router";
import guest from "./src/handlers/guest/guest.router";
import swaggerDocs from "./swagger/swagger-docs";

const app = express();

dbConnect();

swaggerDocs(app);

app.use(cookieParser());

app.use(helmet());

app.use(express.json());

app.use(
  rateLimit({
    windowMs: 60 * 60 * 1000,
    max: 1000,
    message: "you can only make 1000 requests per hour, yala ya 3m hess",
  })
);

app.use(compression());

app.use("/auth", authRouter);

app.use("/admin", admin);

app.use("/user", user);

app.use("/api", guest);

app.use((req, res, next) => {
  res.status(404).send("Not Found");
});

app.use((err: any, req: Request, res: Response, nex: NextFunction) => {
  console.error(err.stack);
  res.status(err.status).json({
    message: err.message || "Something went wrong!",
  });
});

app.listen(environment.PORT, () => {
  console.log(`Server running at http://localhost:${environment.PORT}`);
});

import mongoose from "mongoose";
import { environment } from "./environment";

export async function dbConnect() {
  return mongoose.connect(environment.DB_URL);
}


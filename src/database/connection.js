import mongoose from "mongoose";
import { env } from "../../config/env.service.js";
export const databaseconection = async () => {

   await mongoose.connect(env.database_url)

   console.log("database connected")

}
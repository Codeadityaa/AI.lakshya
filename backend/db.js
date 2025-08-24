import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
export default async function connectDB(){
  const uri = process.env.DATABASE_URI || "mongodb://localhost:27017/lakshya";
  await mongoose.connect(uri);
  console.log("MongoDB connected");
}

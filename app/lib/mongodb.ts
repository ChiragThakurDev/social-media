"use server";
import mongoose from "mongoose";

const MONGODB_URI =
  process.env.MONGODB_URI ||


let isConnected = false;

async function mongoConn() {
  if (isConnected) {
    console.log("Using existing MongoDB connection");
    return;
  }

  try {
    await mongoose.connect(MONGODB_URI);
    isConnected = true;
    console.log("Connected to MongoDB successfully");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    throw error;
  }
}

export default mongoConn;

"use server";
import { NextResponse } from "next/server";
import mongoConn from "@/app/lib/mongodb";
import UserModel from "@/app/models/User.model";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    const { name, email, password } = await request.json();

    // Validate input
    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 },
      );
    }

    // Connect to MongoDB
    await mongoConn();
    console.log("MongoDB connected for signup");

    // Check if user already exists
    const existingUser = await UserModel.findOne({
      email: email.toLowerCase(),
    });
    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists with this email" },
        { status: 400 },
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create new user
    const newUser = new UserModel({
      email: email.toLowerCase(),
      name,
      password: hashedPassword,
    });

    console.log("Creating user:", { email: email.toLowerCase(), name });
    await newUser.save();
    console.log("User saved successfully!");

    return NextResponse.json(
      { message: "User created successfully" },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error creating user:", error);
    return NextResponse.json(
      {
        message: "Internal Server Error",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}

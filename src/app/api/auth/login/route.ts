import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import connectToDatabase from "@/lib/mongodb";
import Farmer from "@/models/Farmer";
import { mockFarmers } from "@/lib/mockDb";

export async function POST(request: Request) {
  try {
    const { phone, password } = await request.json();

    if (!phone || !password) {
      return NextResponse.json({ message: "Phone and password are required." }, { status: 400 });
    }

    const MONGODB_URI = process.env.MONGODB_URI;
    
    let farmerData;

    if (MONGODB_URI) {
      await connectToDatabase();
      const farmer = await Farmer.findOne({ phone });
      if (!farmer) {
        return NextResponse.json({ message: "Invalid phone or password." }, { status: 401 });
      }
      
      const isMatch = await bcrypt.compare(password, farmer.password);
      if (!isMatch) {
        return NextResponse.json({ message: "Invalid phone or password." }, { status: 401 });
      }
      farmerData = farmer;
    } else {
      // MOCK FLOW
      const farmer = mockFarmers.find(f => f.phone === phone);
      if (!farmer) {
        return NextResponse.json({ message: "Invalid phone or password." }, { status: 401 });
      }
      const isMatch = await bcrypt.compare(password, farmer.password);
      if (!isMatch) {
        return NextResponse.json({ message: "Invalid phone or password." }, { status: 401 });
      }
      farmerData = farmer;
    }

    const token = jwt.sign(
      { userId: farmerData._id, phone: farmerData.phone },
      process.env.JWT_SECRET || "fallback_secret_for_development",
      { expiresIn: "7d" }
    );

    const response = NextResponse.json({ message: "Login successful", userId: farmerData._id }, { status: 200 });
    
    response.cookies.set({
      name: "token",
      value: token,
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error: any) {
    console.error("Login error:", error);
    return NextResponse.json({ message: "An error occurred during login." }, { status: 500 });
  }
}

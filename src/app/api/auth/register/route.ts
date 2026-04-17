import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectToDatabase from "@/lib/mongodb";
import Farmer from "@/models/Farmer";
import { mockFarmers } from "@/lib/mockDb";

export async function POST(request: Request) {
  try {
    const { name, phone, password, cropType, soilType, farmSize, language } = await request.json();

    if (!name || !phone || !password) {
      return NextResponse.json({ message: "Name, phone, and password are required." }, { status: 400 });
    }

    const MONGODB_URI = process.env.MONGODB_URI;

    if (MONGODB_URI) {
      await connectToDatabase();
      const existingFarmer = await Farmer.findOne({ phone });
      if (existingFarmer) {
        return NextResponse.json({ message: "A user with this phone number already exists." }, { status: 409 });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const newFarmer = await Farmer.create({
        name,
        phone,
        password: hashedPassword,
        cropType,
        soilType,
        farmSize: farmSize ? Number(farmSize) : undefined,
        language: language || "en",
      });
      return NextResponse.json({ message: "Registration successful", userId: newFarmer._id }, { status: 201 });
    } else {
      // MOCK FLOW
      const existing = mockFarmers.find(f => f.phone === phone);
      if (existing) {
        return NextResponse.json({ message: "A user with this phone number already exists." }, { status: 409 });
      }
      
      const hashedPassword = await bcrypt.hash(password, 10);
      const newMockFarmer = {
        _id: "mock_id_" + Date.now(),
        name,
        phone,
        password: hashedPassword,
        cropType,
        soilType,
        farmSize,
        language
      };
      mockFarmers.push(newMockFarmer);
      return NextResponse.json({ message: "Registration successful (Mock)", userId: newMockFarmer._id }, { status: 201 });
    }
  } catch (error: any) {
    console.error("Registration error:", error);
    return NextResponse.json({ message: "An error occurred during registration." }, { status: 500 });
  }
}

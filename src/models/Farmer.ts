import mongoose from "mongoose";

const FarmerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide your name"],
    },
    phone: {
      type: String,
      required: [true, "Please provide your phone number"],
      unique: true,
    },
    password: {
      type: String,
      required: [true, "Please provide a password"],
    },
    cropType: {
      type: String,
      required: false,
    },
    soilType: {
      type: String,
      required: false,
    },
    farmSize: {
      type: Number, // in acres or hectares
      required: false,
    },
    language: {
      type: String,
      default: "en", 
    },
  },
  { timestamps: true }
);

export default mongoose.models.Farmer || mongoose.model("Farmer", FarmerSchema);

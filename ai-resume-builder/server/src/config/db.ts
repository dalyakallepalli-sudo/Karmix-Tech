import mongoose from "mongoose";

export const connectDB = async (): Promise<void> => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    throw new Error("MONGO_URI is not defined in environment variables");
  }

  try {
    await mongoose.connect(uri);
    console.log("[DB] MongoDB connected successfully");
  } catch (error) {
    console.error("[DB] MongoDB connection failed:", error);
    process.exit(1);
  }
};

import dotenv from "dotenv";
dotenv.config();

const required = ["MONGO_URI", "JWT_SECRET", "GEMINI_API_KEY"] as const;

for (const key of required) {
  if (!process.env[key] && process.env.NODE_ENV !== "test") {
    console.warn(`[ENV] Warning: ${key} is not set. Some features may not work.`);
  }
}

export const env = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGO_URI || "",
  jwtSecret: process.env.JWT_SECRET || "dev_secret_change_me",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  geminiApiKey: process.env.GEMINI_API_KEY || "",
  clientUrl: process.env.CLIENT_URL || "http://localhost:5173",
  nodeEnv: process.env.NODE_ENV || "development",
};

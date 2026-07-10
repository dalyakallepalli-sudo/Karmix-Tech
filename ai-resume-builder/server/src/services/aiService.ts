import { GoogleGenerativeAI } from "@google/generative-ai";
import { env } from "../config/env";
import { AppError } from "../middleware/errorHandler";

const genAI = new GoogleGenerativeAI(env.geminiApiKey);
const MODEL_NAME = "gemini-1.5-flash";

/**
 * Strips markdown code fences that Gemini sometimes wraps JSON in,
 * then parses the result. Throws a clear error on malformed output.
 */
const parseJSONResponse = <T>(raw: string): T => {
  const cleaned = raw.replace(/```json/gi, "").replace(/```/g, "").trim();
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    throw new AppError("AI returned an unparseable response. Please try again.", 502);
  }
};

export const generateText = async (prompt: string): Promise<string> => {
  if (!env.geminiApiKey) {
    throw new AppError("Gemini API key is not configured on the server.", 500);
  }
  try {
    const model = genAI.getGenerativeModel({ model: MODEL_NAME });
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (err) {
    console.error("[AI SERVICE] Gemini call failed:", err);
    throw new AppError("AI generation failed. Please try again shortly.", 502);
  }
};

export const generateJSON = async <T>(prompt: string): Promise<T> => {
  const raw = await generateText(prompt);
  return parseJSONResponse<T>(raw);
};

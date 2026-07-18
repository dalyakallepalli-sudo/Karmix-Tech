import { GoogleGenAI } from "@google/genai";
import { env } from "../config/env";
import { AppError } from "../middleware/errorHandler";

const ai = new GoogleGenAI({ apiKey: env.geminiApiKey });

// gemini-flash-latest: current (as of writing) stable, low-latency model with
// strong reasoning for structured JSON generation. Model names get
// deprecated/shut down periodically — if generation starts failing with a
// "model not found" style error, check https://ai.google.dev/gemini-api/docs/models
// for the current stable model list and update this constant.
const MODEL_NAME = "gemini-flash-latest";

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
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });
    const text = response.text;
    if (!text) {
      throw new AppError("AI returned an empty response. Please try again.", 502);
    }
    return text;
  } catch (err

  ) {
    if (err instanceof AppError) throw err;
    console.error("[AI SERVICE] Gemini call failed:", err);
    throw new AppError("AI generation failed. Please try again shortly.", 502);
  }
};

export const generateJSON = async <T>(prompt: string): Promise<T> => {
  const raw = await generateText(prompt);
  return parseJSONResponse<T>(raw);
};

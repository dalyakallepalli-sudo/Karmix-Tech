"""Optional Gemini adapter. The app remains usable with a deterministic fallback."""
import json
import os
from dotenv import load_dotenv

load_dotenv()


class GeminiService:
    def __init__(self):
        self.api_key = os.getenv("GEMINI_API_KEY", "").strip()
        self.model = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")
        self._client = None

    @property
    def available(self) -> bool:
        return bool(self.api_key)

    def generate(self, prompt: str) -> str:
        if not self.available:
            raise RuntimeError("Gemini API key is not configured.")
        try:
            from google import genai
            if self._client is None:
                self._client = genai.Client(api_key=self.api_key)
            response = self._client.models.generate_content(model=self.model, contents=prompt)
            text = getattr(response, "text", None)
            if not text:
                raise ValueError("Gemini returned an empty response.")
            return text.strip()
        except Exception as exc:
            raise RuntimeError("The AI service is temporarily unavailable.") from exc


def parse_json_response(text: str) -> dict:
    cleaned = text.strip().removeprefix("````json").removeprefix("```json").removesuffix("```").strip()
    value = json.loads(cleaned)
    if not isinstance(value, dict):
        raise ValueError("Expected a JSON object.")
    return value

from __future__ import annotations

import os
from typing import Any

from dotenv import load_dotenv

load_dotenv()


def _extract_text(response: Any) -> str:
    if response is None:
        return ""

    if hasattr(response, "text") and response.text:
        return str(response.text)

    if hasattr(response, "candidates") and response.candidates:
        candidate = response.candidates[0]
        if hasattr(candidate, "content") and hasattr(candidate.content, "parts"):
            text_parts = []
            for part in candidate.content.parts:
                if hasattr(part, "text"):
                    text_parts.append(str(part.text))
            if text_parts:
                return "\n".join(text_parts)

    return str(response)


def fallback_content(prompt: str) -> str:
    prompt_lower = prompt.lower()
    if "blog" in prompt_lower or "title" in prompt_lower:
        return """Title: Building a Strong Foundation with Python

Introduction
Learning Python is a great way to begin a journey into programming, automation, and modern technology. It is simple to read, flexible to use, and suitable for beginners who want to build practical skills.

Main Sections
1. Why Python is beginner-friendly
Python uses a clear and readable syntax that makes it easier to learn compared with many other coding languages.

2. What you can do with Python
You can use Python for automation, web development, data analysis, AI, and scripting tasks.

3. A simple way to start learning
Begin with basic concepts such as variables, loops, functions, and conditionals. Practice by creating real mini-projects and building confidence gradually.

Conclusion
Python is a useful skill for students, career switchers, and anyone looking to build digital capability. A steady learning plan and regular practice can help you improve consistently.
"""

    if "instagram" in prompt_lower or "caption" in prompt_lower:
        return """Attention-grabbing opening: Small steps, big results. ✨

Caption body: Building better habits starts with one simple decision. Whether you're learning something new or improving your routine, consistency is what creates real progress.

Call-to-action: Comment 'START' if you're ready to build your next positive habit.

Hashtags: #GrowthMindset #DailyProgress #BetterHabits #SelfImprovement #SmallWins
"""

    if "linkedin" in prompt_lower:
        return """Strong opening hook: Learning never stops when you stay curious.

Main content: I am continuing to build practical skills through hands-on learning, reflection, and persistence. Every small step adds up and helps me become more confident in my work and communication.

Value for the audience: This journey is a reminder that growth often comes from consistent effort, curiosity, and the willingness to keep improving.

Call-to-action: I would love to connect with professionals who are also learning, growing, and sharing ideas.

Hashtags: #CareerGrowth #LearningJourney #ProfessionalDevelopment #LinkedInCommunity
"""

    if "email" in prompt_lower:
        return """Subject line: Request for a Brief Meeting

Greeting: Dear [Name],

Body: Thank you for your time and for speaking with me about your work. I would appreciate the opportunity to schedule a brief meeting to learn more about your needs and explore possible next steps. Please let me know a time that works for you.

Call-to-action: Kindly share your availability, and I would be happy to coordinate accordingly.

Professional closing: Best regards,
[Your Name]
"""

    if "marketing" in prompt_lower:
        return """Attention-grabbing headline: Turn your goals into progress.

Benefits: A simple tool for planning better, staying focused, and building momentum every day.

Value proposition: Designed for people who want a practical way to manage tasks, stay organized, and improve their daily routine.

Call-to-action: Start today and make your next step count.
"""

    if "product" in prompt_lower:
        return """Product introduction: A practical everyday item designed to make daily routines easier and more convenient.

Key features: Reusable design, lightweight construction, and easy-to-carry form.

Benefits: Helps users stay prepared, reduce waste, and enjoy a more convenient experience throughout the day.

Target customer relevance: Ideal for students, commuters, travelers, and anyone looking for a simple and reliable daily essential.

Call-to-action: Choose the option that fits your routine and enjoy a smarter everyday companion.
"""

    return """Fallback response: The AI service is currently unavailable, but the app is still working. Please check your Gemini API key and connection, then retry.

This response is a placeholder generated to keep the system functional and understandable during a service outage.
"""


def generate_with_gemini(prompt: str, model: str = "gemini-2.5-flash") -> dict[str, Any]:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return {
            "content": fallback_content(prompt),
            "fallback_used": True,
            "provider": "fallback",
            "error": "GEMINI_API_KEY is missing.",
        }

    try:
        from google import genai

        client = genai.Client(api_key=api_key)
        response = client.models.generate_content(model=model, contents=prompt)
        generated_text = _extract_text(response)
        if not generated_text:
            raise ValueError("Gemini returned empty content.")

        return {
            "content": generated_text,
            "fallback_used": False,
            "provider": "gemini",
            "error": None,
        }
    except Exception as exc:  # pragma: no cover - depends on runtime env
        return {
            "content": fallback_content(prompt),
            "fallback_used": True,
            "provider": "fallback",
            "error": str(exc),
        }

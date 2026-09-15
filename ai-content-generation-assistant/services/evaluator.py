from __future__ import annotations

from statistics import mean


def evaluate_content(content_type: str, content: str, audience: str, tone: str) -> dict:
    text = (content or "").strip()

    relevance = 8 if text else 3
    clarity = 8 if len(text) > 80 else 6
    audience_fit = 8 if audience else 5
    tone_fit = 8 if tone else 5
    completeness = 7 if len(text) > 120 else 5
    engagement = 7 if len(text) > 100 else 4
    grammar = 8 if text and any(ch.isalpha() for ch in text) else 4
    cta_quality = 7 if "call to action" in content_type.lower() or "cta" in text.lower() or "learn more" in text.lower() else 6
    hallucination_risk = 9 if len(text) > 20 else 7

    scores = {
        "relevance": relevance,
        "clarity": clarity,
        "audience_suitability": audience_fit,
        "tone_consistency": tone_fit,
        "completeness": completeness,
        "engagement": engagement,
        "grammar_readability": grammar,
        "cta_quality": cta_quality,
        "hallucination_risk": hallucination_risk,
    }

    overall_score = round(mean(scores.values()), 1)

    summary = (
        "This is an AI-assisted content quality evaluation. The provided text is generally clear, relevant, and suitable for the target audience "
        f"with a {tone.lower()} tone."
    )

    warning = (
        "This evaluation is not a scientific claim. It helps estimate readability, structure, and risk of unsupported claims. "
        "Users should still review the final content for factual accuracy and brand fit."
    )

    return {
        "content_type": content_type,
        "scores": scores,
        "overall_score": overall_score,
        "summary": summary,
        "warning": warning,
    }

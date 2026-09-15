from __future__ import annotations

from typing import Any

from prompts.blog_prompts import build_blog_prompt
from prompts.email_prompts import build_email_prompt
from prompts.evaluation_prompts import build_improvement_prompt
from prompts.linkedin_prompts import build_linkedin_prompt
from prompts.marketing_prompts import build_marketing_prompt
from prompts.product_prompts import build_product_prompt
from prompts.social_prompts import build_instagram_prompt
from services.evaluator import evaluate_content
from services.gemini_service import generate_with_gemini
from utils.validators import validate_content_request

CONTENT_TYPE_TO_PROMPT_BUILDER = {
    "Blog": build_blog_prompt,
    "Instagram Caption": build_instagram_prompt,
    "LinkedIn Post": build_linkedin_prompt,
    "Professional Email": build_email_prompt,
    "Marketing Copy": build_marketing_prompt,
    "Product Description": build_product_prompt,
}


def _build_structured_prompt(content_type: str, **kwargs: Any) -> str:
    builder = CONTENT_TYPE_TO_PROMPT_BUILDER.get(content_type)
    if not builder:
        raise ValueError(f"Invalid content type '{content_type}'.")
    return builder(**kwargs)


def run_content_workflow(
    content_type: str,
    topic: str,
    audience: str,
    tone: str,
    length: str,
    keywords: str | None = None,
    platform: str | None = None,
    additional_instructions: str | None = None,
) -> dict[str, Any]:
    validation = validate_content_request(
        content_type=content_type,
        topic=topic,
        audience=audience,
        tone=tone,
        length=length,
        keywords=keywords,
        platform=platform,
        additional_instructions=additional_instructions,
    )

    if not validation["is_valid"]:
        return {
            "success": False,
            "error": "; ".join(validation["errors"]),
            "fallback_used": False,
            "content": "",
            "prompt": "",
            "evaluation": {},
        }

    try:
        prompt = _build_structured_prompt(
            content_type=content_type,
            topic=topic,
            audience=audience,
            tone=tone,
            length=length,
            keywords=keywords or "",
            platform=platform or "",
            additional_instructions=additional_instructions or "",
        )
    except ValueError as exc:
        return {
            "success": False,
            "error": str(exc),
            "fallback_used": False,
            "content": "",
            "prompt": "",
            "evaluation": {},
        }

    generation = generate_with_gemini(prompt)
    content = generation.get("content", "")
    evaluation = evaluate_content(content_type, content, audience, tone)

    return {
        "success": True,
        "error": None,
        "fallback_used": generation.get("fallback_used", False),
        "content": content,
        "prompt": prompt,
        "evaluation": evaluation,
    }


def improve_generated_content(content: str, improvement_request: str, content_type: str) -> dict[str, Any]:
    prompt = build_improvement_prompt(content=content, improvement_request=improvement_request, content_type=content_type)
    generation = generate_with_gemini(prompt)
    improved_content = generation.get("content", content)
    return {
        "content": improved_content,
        "fallback_used": generation.get("fallback_used", False),
        "prompt": prompt,
    }

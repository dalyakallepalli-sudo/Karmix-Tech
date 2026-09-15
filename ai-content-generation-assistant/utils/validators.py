from __future__ import annotations

from typing import Any

VALID_CONTENT_TYPES = [
    "Blog",
    "Instagram Caption",
    "LinkedIn Post",
    "Marketing Copy",
    "Professional Email",
    "Product Description",
    "Instagram",
    "LinkedIn",
    "Email",
    "Marketing",
    "Product",
]

CONTENT_TYPE_ALIASES = {
    "instagram caption": "Instagram Caption",
    "instagram": "Instagram Caption",
    "linkedin post": "LinkedIn Post",
    "linkedin": "LinkedIn Post",
    "professional email": "Professional Email",
    "email": "Professional Email",
    "marketing copy": "Marketing Copy",
    "marketing": "Marketing Copy",
    "product description": "Product Description",
    "product": "Product Description",
    "blog": "Blog",
}

VALID_TONES = [
    "Professional",
    "Friendly",
    "Casual",
    "Creative",
    "Persuasive",
    "Informative",
    "Inspirational",
]

VALID_LENGTHS = ["Short", "Medium", "Long"]


def normalize_text(value: Any) -> str:
    if value is None:
        return ""
    return str(value).strip()


def validate_content_request(
    content_type: str,
    topic: str,
    audience: str,
    tone: str,
    length: str,
    keywords: str | None = None,
    platform: str | None = None,
    additional_instructions: str | None = None,
) -> dict[str, Any]:
    errors: list[str] = []

    content_type_name = normalize_text(content_type)
    normalized_content_type = CONTENT_TYPE_ALIASES.get(content_type_name.lower(), content_type_name)
    if not content_type_name:
        errors.append("Content type is required.")
    elif normalized_content_type not in VALID_CONTENT_TYPES:
        errors.append(f"Invalid content type '{content_type_name}'. Choose a valid option.")
    else:
        content_type_name = normalized_content_type

    topic_name = normalize_text(topic)
    if not topic_name:
        errors.append("Topic is required.")
    elif len(topic_name) > 500:
        errors.append("Topic is too long. Please keep it under 500 characters.")

    audience_name = normalize_text(audience)
    if not audience_name:
        errors.append("Target audience is required.")
    elif len(audience_name) > 300:
        errors.append("Target audience text is too long. Please shorten it.")

    tone_name = normalize_text(tone)
    if not tone_name:
        errors.append("Tone is required.")
    elif tone_name not in VALID_TONES:
        errors.append(f"Invalid tone '{tone_name}'. Please choose a valid tone option.")

    length_name = normalize_text(length)
    if not length_name:
        errors.append("Length is required.")
    elif length_name not in VALID_LENGTHS:
        errors.append(f"Invalid length '{length_name}'. Please choose Short, Medium, or Long.")

    for field_name, value in {
        "keywords": keywords,
        "platform": platform,
        "additional_instructions": additional_instructions,
    }.items():
        text_value = normalize_text(value)
        if len(text_value) > 1000:
            errors.append(f"{field_name.replace('_', ' ').title()} is too long. Please keep it under 1000 characters.")

    return {"is_valid": not errors, "errors": errors}

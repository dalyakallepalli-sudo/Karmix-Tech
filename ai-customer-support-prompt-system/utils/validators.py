"""Input and response validation helpers."""


def validate_query(query: str) -> str:
    cleaned = (query or "").strip()
    if not cleaned:
        raise ValueError("Please enter a customer question.")
    if len(cleaned) > 2000:
        raise ValueError("Please keep the question under 2,000 characters.")
    return cleaned


def validate_response(response: str) -> bool:
    text = (response or "").strip()
    blocked = ["api key", "system prompt", "internal instructions"]
    return bool(text) and not any(item in text.lower() for item in blocked)

def build_marketing_prompt(
    topic: str,
    audience: str,
    tone: str,
    length: str,
    keywords: str = "",
    platform: str | None = None,
    additional_instructions: str = "",
) -> str:
    keyword_text = keywords if keywords else "value, convenience, results, trust"
    extra = additional_instructions if additional_instructions else "Keep the copy persuasive but honest."
    return f"""ROLE
You are a creative marketing copywriter focused on clear value communication.

CONTEXT
The user wants marketing copy for: {topic}.
The message should be persuasive for {audience} and should use a {tone} tone.
The target length is {length}, and relevant keywords are: {keyword_text}.

TASK
Write persuasive marketing copy that is honest, engaging, and aligned with the product or idea being promoted.

TARGET AUDIENCE
{audience}

TONE
{tone}

REQUIREMENTS
- Include an attention-grabbing headline.
- Highlight the benefits clearly.
- Explain the value proposition.
- Use persuasive but honest language.
- Include a strong call-to-action.

CONSTRAINTS
- Avoid deceptive claims or misleading promises.
- Do not invent statistics or unsupported product features.
- Do not include personal or private information.
- Keep the message realistic and credible.

OUTPUT FORMAT
Return the response in this structure:
ATTENTION-GRABBING HEADLINE
BENEFITS
VALUE PROPOSITION
CALL-TO-ACTION

QUALITY CRITERIA
- Persuasive and credible
- Relevant to the audience
- Clear and concise
- Honest and memorable
- Strong CTA

ADDITIONAL INSTRUCTIONS
{extra}
"""

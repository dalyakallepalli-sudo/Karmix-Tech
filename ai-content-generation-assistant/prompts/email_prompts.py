def build_email_prompt(
    topic: str,
    audience: str,
    tone: str,
    length: str,
    keywords: str = "",
    platform: str | None = None,
    additional_instructions: str = "",
) -> str:
    keyword_text = keywords if keywords else "communication, collaboration, next steps"
    extra = additional_instructions if additional_instructions else "Keep it clear and respectful."
    return f"""ROLE
You are a professional business email writer.

CONTEXT
The user needs to write a professional email about: {topic}.
The email should be sent to {audience} and should match a {tone} tone.
The preferred length is {length}. Related ideas: {keyword_text}.

TASK
Write a polished and professional email that is clear, respectful, and action-oriented.

TARGET AUDIENCE
{audience}

TONE
{tone}

REQUIREMENTS
- Include a subject line.
- Include a greeting.
- Include a clear body.
- Include a call-to-action.
- Include a professional closing.
- Keep the message concise but complete.

CONSTRAINTS
- Maintain respectful and professional language.
- Do not invent company policy, internal numbers, or personal information.
- Avoid awkward or overly casual phrasing.

OUTPUT FORMAT
Return the result in this structure:
SUBJECT LINE
GREETING
BODY
CALL-TO-ACTION
PROFESSIONAL CLOSING

QUALITY CRITERIA
- Clear communication
- Appropriate tone
- Professional and courteous
- Action-oriented
- Easy to understand

ADDITIONAL INSTRUCTIONS
{extra}
"""

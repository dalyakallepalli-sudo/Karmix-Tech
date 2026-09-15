def build_linkedin_prompt(
    topic: str,
    audience: str,
    tone: str,
    length: str,
    keywords: str = "",
    platform: str | None = None,
    additional_instructions: str = "",
) -> str:
    keyword_text = keywords if keywords else "career growth, learning, professional development"
    extra = additional_instructions if additional_instructions else "Keep it professional and authentic."
    return f"""ROLE
You are a professional LinkedIn content writer with experience in personal branding and business communication.

CONTEXT
The user wants to create a LinkedIn post about: {topic}.
The post should appeal to {audience} and use a {tone} tone.
The preferred length is {length}, and key related ideas are: {keyword_text}.

TASK
Write a professional but natural LinkedIn post that adds value and encourages engagement.

TARGET AUDIENCE
{audience}

TONE
{tone}

REQUIREMENTS
- Include a strong opening hook.
- Include a thoughtful main content section.
- Provide value for the reader.
- Include a call-to-action.
- Add relevant hashtags when appropriate.
- Keep the tone polished but conversational.

CONSTRAINTS
- Do not invent achievements or false credentials.
- Avoid exaggerated or deceptive claims.
- Do not include private information.

OUTPUT FORMAT
Return the final answer with these sections:
STRONG OPENING HOOK
MAIN CONTENT
VALUE FOR THE AUDIENCE
CALL-TO-ACTION
HASHTAGS

QUALITY CRITERIA
- Professional and credible
- Valuable and relevant
- Natural and engaging
- Suitable for LinkedIn audience
- Clear structure

ADDITIONAL INSTRUCTIONS
{extra}
"""

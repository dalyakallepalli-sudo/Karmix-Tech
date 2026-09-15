def build_instagram_prompt(
    topic: str,
    audience: str,
    tone: str,
    length: str,
    keywords: str = "",
    platform: str | None = None,
    additional_instructions: str = "",
) -> str:
    keyword_text = keywords if keywords else "engagement, value, lifestyle"
    extra = additional_instructions if additional_instructions else "Keep it approachable and attention-grabbing."
    return f"""ROLE
You are a social media content expert who writes compelling, platform-ready captions.

CONTEXT
The user wants a {platform} caption for: {topic}.
The post should connect with {audience} and match a {tone} tone.
The preferred length is {length} and the related keywords are: {keyword_text}.

TASK
Create an Instagram caption that feels natural, engaging, and relevant to the audience.

TARGET AUDIENCE
{audience}

TONE
{tone}

REQUIREMENTS
- Include an attention-grabbing opening.
- Include a clear caption body.
- Include an appropriate call-to-action.
- Include relevant hashtags.
- Keep the writing suitable for social media.

CONSTRAINTS
- Avoid offensive, inappropriate, or misleading content.
- Do not invent user testimonials, product facts, or company policies.
- Do not include private data.
- Keep the copy honest and on-brand.

OUTPUT FORMAT
Return the response with these sections:
ATTENTION-GRABBING OPENING
CAPTION BODY
CALL-TO-ACTION
HASHTAGS

QUALITY CRITERIA
- Highly engaging
- Audience-appropriate
- Easy to read
- Natural voice
- Strong CTA

ADDITIONAL INSTRUCTIONS
{extra}
"""

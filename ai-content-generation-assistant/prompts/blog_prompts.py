def build_blog_prompt(
    topic: str,
    audience: str,
    tone: str,
    length: str,
    keywords: str = "",
    platform: str | None = None,
    additional_instructions: str = "",
) -> str:
    keyword_text = keywords if keywords else "general discussion"
    extra = additional_instructions if additional_instructions else "Keep it readable and useful."
    return f"""ROLE
You are an expert blog writer and content strategist.

CONTEXT
The user wants to create a blog post on the topic: {topic}.
The content should be useful, engaging, and suitable for {audience}.
The desired tone is {tone} and the preferred length is {length}.
Related keywords: {keyword_text}.

TASK
Write a high-quality blog post that explains the topic clearly and adds practical value.
The article should be easy to read and should feel natural to a real audience.

TARGET AUDIENCE
{audience}

TONE
{tone}

REQUIREMENTS
- Include a clear and engaging title.
- Include an introduction.
- Include main sections with relevant information.
- Include useful insights, examples, or practical guidance where relevant.
- End with a conclusion.
- Use natural and readable language.
- Keep the content aligned with the requested tone and length.

CONSTRAINTS
- Do not invent statistics, claims, or facts that were not provided.
- Do not include private or sensitive information.
- Do not write deceptive or misleading content.
- Avoid using unsupported product claims.

OUTPUT FORMAT
Return the final answer in this structure:
TITLE
INTRODUCTION
MAIN SECTIONS
CONCLUSION

QUALITY CRITERIA
- Relevant to the topic
- Easy to understand
- Clear flow and structure
- Appropriate for the selected audience
- Consistent tone and readability

ADDITIONAL INSTRUCTIONS
{extra}
"""

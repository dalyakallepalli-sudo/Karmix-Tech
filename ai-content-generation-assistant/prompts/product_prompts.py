def build_product_prompt(
    topic: str,
    audience: str,
    tone: str,
    length: str,
    keywords: str = "",
    platform: str | None = None,
    additional_instructions: str = "",
) -> str:
    keyword_text = keywords if keywords else "quality, convenience, simplicity, value"
    extra = additional_instructions if additional_instructions else "Avoid inventing specifications."
    return f"""ROLE
You are a product copywriter who creates clear, customer-friendly product descriptions.

CONTEXT
The user wants a product description for: {topic}.
The description should be useful for {audience} and should match a {tone} tone.
The preferred length is {length}. Relevant keywords: {keyword_text}.

TASK
Create a product description that introduces the product clearly and explains why it is useful to the target customer.

TARGET AUDIENCE
{audience}

TONE
{tone}

REQUIREMENTS
- Include a product introduction.
- Include key features.
- Include benefits.
- Show why it is relevant to the target customer.
- Include a call-to-action.

CONSTRAINTS
- Do not invent factual product specifications that the user did not provide.
- Do not create fake technical claims or unverifiable data.
- Do not include unsupported claims.
- Keep the description honest and useful.

OUTPUT FORMAT
Return the final answer in this structure:
PRODUCT INTRODUCTION
KEY FEATURES
BENEFITS
TARGET CUSTOMER RELEVANCE
CALL-TO-ACTION

QUALITY CRITERIA
- Clear and customer-focused
- Honest description
- Strong value communication
- Suitable for target audience
- Good readability

ADDITIONAL INSTRUCTIONS
{extra}
"""

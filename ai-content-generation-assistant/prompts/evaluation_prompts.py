def build_evaluation_prompt(content_type: str, content: str, audience: str, tone: str) -> str:
    return f"""ROLE
You are an AI content quality reviewer.

CONTEXT
The user generated a {content_type} for {audience} with a {tone} tone.
The content is:
{content}

TASK
Review the output using a structured quality rubric. Evaluate it fairly and keep the assessment practical.

TARGET AUDIENCE
{audience}

TONE
{tone}

REQUIREMENTS
Score each category from 1 to 10:
- Relevance
- Clarity
- Audience suitability
- Tone consistency
- Completeness
- Engagement
- Grammar and readability
- Call-to-action quality where applicable
- Hallucination/factual-risk warning

Also provide:
- An overall score
- A short summary
- A brief warning section describing any factual or quality risks

CONSTRAINTS
- Do not claim scientific certainty.
- Keep the evaluation AI-assisted and practical, not absolute.
- Avoid inventing facts.

OUTPUT FORMAT
Return JSON with:
{
  "scores": {"relevance": 0, "clarity": 0, "audience_suitability": 0, "tone_consistency": 0, "completeness": 0, "engagement": 0, "grammar_readability": 0, "cta_quality": 0, "hallucination_risk": 0},
  "overall_score": 0,
  "summary": "...",
  "warning": "..."
}

QUALITY CRITERIA
- Honest and realistic judgment
- Reasonable quality check
- Clear explanation of risks
- Practical suggestions when needed
"""


def build_improvement_prompt(content: str, improvement_request: str, content_type: str) -> str:
    return f"""ROLE
You are a content editor and prompt engineer.

CONTEXT
The user wants to improve existing content.
Content type: {content_type}
Original content:
{content}

TASK
Revise and improve the content using the user's instruction: {improvement_request}.

TARGET AUDIENCE
The same audience as the original content.

TONE
Maintain a polished and engaging tone appropriate for the content type.

REQUIREMENTS
- Respect the original meaning and purpose.
- Improve clarity, structure, and engagement.
- Keep the content aligned with the selected content type.
- Preserve factual honesty.

CONSTRAINTS
- Do not add unsupported facts or fictional claims.
- Do not invent product details.
- Do not include private or sensitive information.

OUTPUT FORMAT
Provide only the improved content with clear structure appropriate to the content type.

QUALITY CRITERIA
- Better wording and flow
- More engaging and polished
- Clear focus on the user's requested improvement
- Honest and relevant
"""

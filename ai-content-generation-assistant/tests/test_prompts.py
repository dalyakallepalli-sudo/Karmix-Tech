from prompts.blog_prompts import build_blog_prompt
from prompts.email_prompts import build_email_prompt
from prompts.linkedin_prompts import build_linkedin_prompt
from prompts.marketing_prompts import build_marketing_prompt
from prompts.product_prompts import build_product_prompt
from prompts.social_prompts import build_instagram_prompt


def test_blog_prompt_contains_required_sections():
    prompt = build_blog_prompt(
        topic="Learning Python",
        audience="Beginners",
        tone="Informative",
        length="Medium",
        keywords="python, fundamentals, coding",
        additional_instructions="Keep it easy to read",
    )
    assert "ROLE" in prompt
    assert "CONTEXT" in prompt
    assert "TASK" in prompt
    assert "TITLE" in prompt
    assert "CONCLUSION" in prompt


def test_instagram_prompt_contains_caption_requirements():
    prompt = build_instagram_prompt(
        topic="Skincare routine",
        audience="Young professionals",
        tone="Friendly",
        length="Short",
        keywords="skincare, glow, hydration",
        platform="Instagram",
        additional_instructions="Make it engaging",
    )
    assert "ATTENTION-GRABBING OPENING" in prompt
    assert "CALL-TO-ACTION" in prompt
    assert "HASHTAGS" in prompt


def test_linkedin_prompt_contains_professional_sections():
    prompt = build_linkedin_prompt(
        topic="AI internship experience",
        audience="Tech recruiters",
        tone="Professional",
        length="Medium",
        keywords="AI, internship, learning",
        additional_instructions="Keep it authentic",
    )
    assert "STRONG OPENING HOOK" in prompt
    assert "VALUE FOR THE AUDIENCE" in prompt
    assert "HASHTAGS" in prompt


def test_email_prompt_contains_email_fields():
    prompt = build_email_prompt(
        topic="Meeting request",
        audience="Potential client",
        tone="Professional",
        length="Medium",
        keywords="meeting, product demo, collaboration",
        additional_instructions="Be concise and respectful",
    )
    assert "SUBJECT LINE" in prompt
    assert "GREETING" in prompt
    assert "CALL-TO-ACTION" in prompt
    assert "PROFESSIONAL CLOSING" in prompt


def test_marketing_prompt_contains_persuasion_sections():
    prompt = build_marketing_prompt(
        topic="Study planning app",
        audience="Students",
        tone="Persuasive",
        length="Medium",
        keywords="productivity, study, focus",
        additional_instructions="Avoid deceptive claims",
    )
    assert "ATTENTION-GRABBING HEADLINE" in prompt
    assert "VALUE PROPOSITION" in prompt
    assert "CALL-TO-ACTION" in prompt


def test_product_prompt_contains_product_sections():
    prompt = build_product_prompt(
        topic="Reusable water bottle",
        audience="Travelers",
        tone="Informative",
        length="Medium",
        keywords="travel, hydration, eco-friendly",
        additional_instructions="Do not invent specs",
    )
    assert "PRODUCT INTRODUCTION" in prompt
    assert "KEY FEATURES" in prompt
    assert "BENEFITS" in prompt
    assert "TARGET CUSTOMER RELEVANCE" in prompt

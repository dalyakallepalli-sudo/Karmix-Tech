from __future__ import annotations

import json
from datetime import datetime

import streamlit as st

from services.content_workflow import improve_generated_content, run_content_workflow

st.set_page_config(page_title="AI Content Generation Assistant", page_icon="✍️", layout="wide")

CONTENT_TYPES = [
    "Blog",
    "Instagram Caption",
    "LinkedIn Post",
    "Marketing Copy",
    "Professional Email",
    "Product Description",
]

TONE_OPTIONS = [
    "Professional",
    "Friendly",
    "Casual",
    "Creative",
    "Persuasive",
    "Informative",
    "Inspirational",
]

LENGTH_OPTIONS = ["Short", "Medium", "Long"]


if "history" not in st.session_state:
    st.session_state.history = []

if "current_prompt" not in st.session_state:
    st.session_state.current_prompt = ""

if "current_content" not in st.session_state:
    st.session_state.current_content = ""

if "current_evaluation" not in st.session_state:
    st.session_state.current_evaluation = {}

if "fallback_used" not in st.session_state:
    st.session_state.fallback_used = False


st.title("AI Content Generation Assistant")
st.caption("Create high-quality blogs, social media posts, emails, and marketing content using structured AI prompting.")

with st.sidebar:
    st.subheader("Content Settings")
    content_type = st.selectbox("Content Type", CONTENT_TYPES)
    tone = st.selectbox("Tone", TONE_OPTIONS)
    length = st.selectbox("Length", LENGTH_OPTIONS)
    audience = st.text_input("Target Audience", placeholder="Students, recruiters, small business owners...")
    platform = st.text_input("Platform", placeholder="Instagram, LinkedIn, Email, Web...")

st.subheader("Generate Content")

col1, col2 = st.columns([2, 1])
with col1:
    topic = st.text_input("Topic / Product", placeholder="Example: Learning Python for beginners")
with col2:
    keywords = st.text_input("Keywords", placeholder="python, coding, beginner, practice")

additional_instructions = st.text_area(
    "Additional Instructions",
    placeholder="Example: Keep it simple, highlight benefits, and avoid exaggerated claims.",
    height=120,
)

button_col1, button_col2, button_col3 = st.columns([1, 1, 1])
with button_col1:
    generate_clicked = st.button("Generate Content")
with button_col2:
    regenerate_clicked = st.button("Regenerate")
with button_col3:
    clear_clicked = st.button("Clear")

if clear_clicked:
    st.session_state.current_content = ""
    st.session_state.current_prompt = ""
    st.session_state.current_evaluation = {}
    st.session_state.fallback_used = False
    st.rerun()


def add_history_item(result: dict):
    st.session_state.history.insert(
        0,
        {
            "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M"),
            "content_type": content_type,
            "topic": topic,
            "audience": audience,
            "tone": tone,
            "length": length,
            "content": result.get("content", ""),
            "evaluation": result.get("evaluation", {}),
            "fallback_used": result.get("fallback_used", False),
            "prompt": result.get("prompt", ""),
        },
    )
    st.session_state.history = st.session_state.history[:5]


if generate_clicked or regenerate_clicked:
    result = run_content_workflow(
        content_type=content_type,
        topic=topic,
        audience=audience,
        tone=tone,
        length=length,
        keywords=keywords,
        platform=platform,
        additional_instructions=additional_instructions,
    )

    if result["success"]:
        st.session_state.current_content = result["content"]
        st.session_state.current_prompt = result["prompt"]
        st.session_state.current_evaluation = result["evaluation"]
        st.session_state.fallback_used = result.get("fallback_used", False)
        add_history_item(result)
        st.success("Content generated successfully.")
        if result.get("fallback_used"):
            st.warning("Fallback mode is active because Gemini is unavailable or the API key is missing.")
    else:
        st.session_state.current_content = ""
        st.session_state.current_prompt = ""
        st.session_state.current_evaluation = {}
        st.session_state.fallback_used = False
        st.error(result["error"])

content_text = st.session_state.current_content
if content_text:
    st.subheader("Generated Content")
    st.text_area("AI Output", value=content_text, height=220, label_visibility="collapsed")

    if st.session_state.current_evaluation:
        st.subheader("Content Evaluation")
        evaluation = st.session_state.current_evaluation
        if "overall_score" in evaluation:
            st.metric("Overall Score", f"{evaluation['overall_score']}/10")

        score_items = evaluation.get("scores", {})
        for label, value in score_items.items():
            key = label.replace("_", " ").title()
            st.caption(f"{key}: {value}/10")

        st.caption(evaluation.get("summary", ""))
        st.caption(evaluation.get("warning", ""))

    st.subheader("Prompt Preview")
    with st.expander("View structured prompt details"):
        st.markdown("### User Input")
        st.code(
            json.dumps(
                {
                    "content_type": content_type,
                    "topic": topic,
                    "audience": audience,
                    "tone": tone,
                    "length": length,
                    "keywords": keywords,
                    "platform": platform,
                    "additional_instructions": additional_instructions,
                },
                indent=2,
            ),
            language="json",
        )
        st.markdown("### Structured Prompt")
        st.code(st.session_state.current_prompt, language="text")
        st.markdown("### AI Output")
        st.code(content_text, language="text")
        st.markdown("### Evaluation")
        st.code(json.dumps(st.session_state.current_evaluation, indent=2), language="json")

    st.subheader("Improve Content")
    improvement_option = st.selectbox(
        "Improvement direction",
        [
            "Make it more engaging",
            "Make it shorter",
            "Make it more professional",
            "Make it more creative",
            "Improve the opening",
            "Improve the CTA",
            "Simplify the language",
        ],
    )
    improve_clicked = st.button("Improve Content")
    if improve_clicked:
        improved = improve_generated_content(content_text, improvement_option, content_type)
        improved_content = improved.get("content", content_text)
        st.session_state.current_content = improved_content
        st.session_state.fallback_used = improved.get("fallback_used", False)
        st.success("Content improved successfully.")
        if improved.get("fallback_used"):
            st.warning("Fallback mode is active during the improvement step.")
        st.text_area("Improved Content", value=improved_content, height=220)

    st.subheader("Content History")
    if st.session_state.history:
        for item in st.session_state.history:
            with st.expander(f"{item['content_type']} • {item['timestamp']}"):
                st.write(item["content"])
                if item.get("evaluation"):
                    st.caption(f"Overall score: {item['evaluation'].get('overall_score', 'N/A')}/10")
    else:
        st.info("No recent content in the current session yet.")

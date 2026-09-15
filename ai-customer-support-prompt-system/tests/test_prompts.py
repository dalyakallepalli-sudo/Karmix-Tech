from prompts.response_prompts import RESPONSE_GENERATION_PROMPT
from services.knowledge_base import KnowledgeBase
from services.prompt_workflow import build_prompt


def test_response_prompt_contains_anti_hallucination_rules():
    assert "Never invent" in RESPONSE_GENERATION_PROMPT
    assert "knowledge-base" in RESPONSE_GENERATION_PROMPT


def test_prompt_generation_injects_context():
    prompt = build_prompt("Where is my order?", {"order_id": "ORD-1001"}, [], "ORDER_STATUS", "Neutral", {"shipping": {}})
    assert "ORD-1001" in prompt
    assert "ORDER_STATUS" in prompt


def test_knowledge_base_retrieval():
    data = KnowledgeBase().retrieve("REFUND")
    assert "refunds" in data
    assert "DEMO/FICTIONAL" in data["demo_notice"]

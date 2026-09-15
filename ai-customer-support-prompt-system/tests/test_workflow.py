from services.prompt_workflow import SupportWorkflow, classify_intent, detect_escalation, detect_sentiment


def customer():
    return {"name": "Rahul Sharma", "order_id": "ORD-1001", "order_status": "Delayed", "expected_delivery": "2026-09-04", "product": "Wireless Headphones"}


def test_delay_intent_and_context_response():
    result = SupportWorkflow().run("My package is late", customer())
    assert result.intent == "DELIVERY_DELAY"
    assert "ORD-1001" in result.response
    assert result.evaluation.hallucination_risk == "Low"


def test_sentiment_detection():
    assert detect_sentiment("You people are useless and I am furious") == "Angry"


def test_fraud_escalates():
    required, reasons = detect_escalation("I think someone accessed my account", "HUMAN_ESCALATION", [])
    assert required and reasons


def test_unknown_question_has_safe_fallback():
    result = SupportWorkflow().run("Can you predict next year's market price?", customer())
    assert result.intent == "UNKNOWN"
    assert result.escalation_required
    assert "verified" in result.response.lower()


def test_follow_up_keeps_history_reference():
    result = SupportWorkflow().run("When will I receive it?", customer(), [{"role": "user", "content": "My order is late"}])
    assert result.context["history_reference"]


def test_explicit_human_request_escalates():
    result = SupportWorkflow().run("Can I speak to a human?", customer())
    assert result.escalation_required
    assert "human support agent" in result.response


def test_intent_categories():
    assert classify_intent("When will I get my refund?") == "REFUND"
    assert classify_intent("I was charged twice") == "PAYMENT"
    assert classify_intent("I cannot access my account") == "ACCOUNT"

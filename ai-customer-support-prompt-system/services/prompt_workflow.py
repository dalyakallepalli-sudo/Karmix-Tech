"""Deterministic customer-support workflow with optional Gemini generation."""
from dataclasses import dataclass, field
from pathlib import Path
import re
from prompts.response_prompts import RESPONSE_GENERATION_PROMPT
from services.evaluator import Evaluation, evaluate_response
from services.knowledge_base import KnowledgeBase
from utils.helpers import compact_json, load_json
from utils.validators import validate_query, validate_response

INTENTS = ("ORDER_STATUS", "DELIVERY_DELAY", "RETURN", "REFUND", "CANCELLATION", "PAYMENT", "ACCOUNT", "PRODUCT_INFO", "GENERAL_FAQ", "COMPLAINT", "HUMAN_ESCALATION", "UNKNOWN")


@dataclass
class WorkflowResult:
    response: str
    intent: str
    sentiment: str
    context: dict
    knowledge: dict
    prompt_type: str
    evaluation: Evaluation
    escalation_required: bool
    escalation_reasons: list[str] = field(default_factory=list)
    used_gemini: bool = False
    error: str | None = None


def classify_intent(query: str) -> str:
    text = query.lower()
    if any(word in text for word in ("fraud", "hacked", "someone accessed", "account compromised", "human", "agent")):
        return "HUMAN_ESCALATION"
    if any(word in text for word in ("late", "delayed", "hasn't arrived", "not arrived")):
        return "DELIVERY_DELAY"
    if any(word in text for word in ("where is", "track", "status", "order")):
        return "ORDER_STATUS"
    if any(word in text for word in ("return", "send back")):
        return "RETURN"
    if any(word in text for word in ("refund", "money back")):
        return "REFUND"
    if any(word in text for word in ("cancel", "cancellation")):
        return "CANCELLATION"
    if any(word in text for word in ("charged twice", "payment", "paid", "card")):
        return "PAYMENT"
    if any(word in text for word in ("password", "log in", "login", "account")):
        return "ACCOUNT"
    if any(word in text for word in ("product", "specification", "features")):
        return "PRODUCT_INFO"
    if any(word in text for word in ("hours", "contact", "support")):
        return "GENERAL_FAQ"
    if any(word in text for word in ("useless", "angry", "terrible", "complaint")):
        return "COMPLAINT"
    return "UNKNOWN"


def detect_sentiment(query: str) -> str:
    text = query.lower()
    if any(word in text for word in ("urgent", "immediately", "asap")):
        return "Urgent"
    if any(word in text for word in ("useless", "angry", "furious", "terrible", "extremely frustrated")):
        return "Angry"
    if any(word in text for word in ("frustrated", "disappointed", "upset")):
        return "Frustrated"
    if "?" in text and any(word in text for word in ("confused", "what does", "how do")):
        return "Confused"
    if any(word in text for word in ("great", "thanks", "happy")):
        return "Positive"
    return "Neutral"


def detect_escalation(query: str, intent: str, history: list[dict]) -> tuple[bool, list[str]]:
    text = query.lower()
    reasons = []
    if any(word in text for word in ("fraud", "hacked", "someone accessed", "compromised")):
        reasons.append("Potential fraud or account compromise")
    if any(word in text for word in ("human", "agent", "real person")):
        reasons.append("Customer explicitly requested a human agent")
    if intent == "UNKNOWN":
        reasons.append("The question is outside the available demo knowledge")
    if len(history) >= 4 and any(word in text for word in ("still", "again", "not resolved")):
        reasons.append("Repeated unresolved issue")
    return bool(reasons), reasons


def build_prompt(query: str, customer: dict, history: list[dict], intent: str, sentiment: str, knowledge: dict) -> str:
    return RESPONSE_GENERATION_PROMPT.format(query=query, intent=intent, sentiment=sentiment, customer=compact_json(customer), knowledge=compact_json(knowledge), history=compact_json(history[-4:]))


def fallback_response(query: str, customer: dict, intent: str, sentiment: str, escalated: bool) -> str:
    name = customer.get("name", "there").split()[0]
    order = customer.get("order_id", "the order")
    opening = "I understand this is frustrating. " if sentiment in {"Angry", "Frustrated", "Urgent"} else ""
    if escalated and intent == "UNKNOWN":
        return "I do not have enough verified information to answer that accurately. This issue requires assistance from a human support agent. Please contact our support team so they can help you further."
    if escalated:
        return f"{opening}I'd like to make sure this is handled correctly. This issue requires assistance from a human support agent. Please contact our support team so they can help you further."
    responses = {
        "DELIVERY_DELAY": f"{opening}I checked the demo record for {name}. Order {order} is currently {customer.get('order_status', 'not available').lower()}, and the expected delivery date is {customer.get('expected_delivery', 'not available')}. I do not have a tracking number in the available record. A support agent can review the delay further.",
        "ORDER_STATUS": f"Your demo order {order} is currently {customer.get('order_status', 'not available').lower()}. The expected delivery date is {customer.get('expected_delivery', 'not available')}.",
        "RETURN": "The demo return window is 30 days after delivery, and products should be unused and in their original packaging. Support can confirm eligibility and next steps.",
        "REFUND": "Approved refunds in the demo policy usually take 5-10 business days after processing and return to the original payment method. I cannot confirm a refund status without a refund record.",
        "PAYMENT": "Please retry once or use another supported payment method. A duplicate charge or serious payment dispute needs human-agent review.",
        "ACCOUNT": "For a password problem, use the password-reset link on the sign-in page. Account-access issues that remain unresolved need human-agent assistance.",
        "GENERAL_FAQ": "Demo support hours are Monday-Friday, 09:00-17:00 UTC. Support can answer questions through the configured support channel.",
        "PRODUCT_INFO": f"The available demo record identifies the product as {customer.get('product', 'not available')}, but it does not include product specifications. I do not want to guess; support can provide approved product details.",
        "CANCELLATION": "I cannot confirm a cancellation from the available demo record. A support agent can check whether the order is still eligible for cancellation.",
        "COMPLAINT": f"{opening}I’m sorry this has been difficult. I can review verified order information, and a support agent can take ownership of anything still unresolved.",
    }
    return responses.get(intent, "I do not have enough verified information to answer that accurately. A support agent can help with this question.")


class SupportWorkflow:
    def __init__(self, customer_path: Path | None = None, knowledge_base: KnowledgeBase | None = None, gemini=None):
        path = customer_path or Path(__file__).parents[1] / "data" / "customers.json"
        self.customers = load_json(path)
        self.knowledge_base = knowledge_base or KnowledgeBase()
        self.gemini = gemini

    def run(self, query: str, customer: dict, history: list[dict] | None = None) -> WorkflowResult:
        query = validate_query(query)
        history = history or []
        intent = classify_intent(query)
        sentiment = detect_sentiment(query)
        context = {"customer": customer, "query": query, "history_reference": history[-4:]}
        knowledge = self.knowledge_base.retrieve(intent)
        escalated, reasons = detect_escalation(query, intent, history)
        prompt = build_prompt(query, customer, history, intent, sentiment, knowledge)
        error = None
        used_gemini = False
        response = ""
        if self.gemini and getattr(self.gemini, "available", False) and not escalated:
            try:
                response = self.gemini.generate(prompt)
                used_gemini = True
            except RuntimeError as exc:
                error = str(exc)
        if not response:
            response = fallback_response(query, customer, intent, sentiment, escalated)
        if not validate_response(response):
            response = "I do not have enough verified information to answer safely. A human support agent should review this request."
            escalated = True
            reasons.append("Draft response failed safety validation")
        evaluation = evaluate_response(response, customer, intent, escalated)
        return WorkflowResult(response, intent, sentiment, context, knowledge, intent, evaluation, escalated, reasons, used_gemini, error)

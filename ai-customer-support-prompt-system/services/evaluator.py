"""Response evaluation and safe fallback policy."""
from dataclasses import dataclass
from utils.validators import validate_response


@dataclass
class Evaluation:
    accuracy: int
    context_relevance: int
    helpfulness: int
    professional_tone: int
    empathy: int
    hallucination_risk: str
    policy_compliance: str

    def as_dict(self) -> dict:
        return self.__dict__.copy()


def evaluate_response(response: str, customer: dict, intent: str, escalated: bool = False) -> Evaluation:
    valid = validate_response(response)
    mentions_order = customer.get("order_id", "") in response
    risk = "Low" if valid else "High"
    return Evaluation(
        accuracy=5 if valid else 1,
        context_relevance=5 if mentions_order or intent in {"GENERAL_FAQ", "UNKNOWN"} else 4,
        helpfulness=4 if valid else 1,
        professional_tone=5 if valid else 1,
        empathy=4 if escalated else 3,
        hallucination_risk=risk,
        policy_compliance="Pass" if valid else "Review",
    )

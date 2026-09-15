"""Demo knowledge-base loading and intent-aware retrieval."""
from pathlib import Path
from utils.helpers import load_json


class KnowledgeBase:
    def __init__(self, path: Path | None = None):
        data_path = path or Path(__file__).parents[1] / "data" / "knowledge_base.json"
        self.data = load_json(data_path)

    def retrieve(self, intent: str) -> dict:
        mapping = {
            "ORDER_STATUS": ["shipping"], "DELIVERY_DELAY": ["shipping"],
            "RETURN": ["returns"], "REFUND": ["refunds"],
            "CANCELLATION": ["shipping"], "PAYMENT": ["payments"],
            "ACCOUNT": ["account"], "PRODUCT_INFO": ["general_faq"],
            "GENERAL_FAQ": ["general_faq"], "COMPLAINT": ["shipping", "general_faq"],
        }
        sections = mapping.get(intent, [])
        return {"demo_notice": self.data["demo_notice"], **{key: self.data[key] for key in sections}}

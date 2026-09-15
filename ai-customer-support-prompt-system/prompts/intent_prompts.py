INTENT_CLASSIFICATION_PROMPT = """Role: You classify customer-support requests.
Task: Choose exactly one intent from ORDER_STATUS, DELIVERY_DELAY, RETURN, REFUND, CANCELLATION, PAYMENT, ACCOUNT, PRODUCT_INFO, GENERAL_FAQ, COMPLAINT, HUMAN_ESCALATION, UNKNOWN.
Context: Query={query}; recent conversation={history}
Instructions: Resolve pronouns from recent conversation when possible. Prefer the most specific intent.
Constraints: Return JSON only: {\"intent\": \"...\", \"confidence\": 0.0, \"reason\": \"brief\"}.
"""

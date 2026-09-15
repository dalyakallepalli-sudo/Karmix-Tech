CONTEXT_EXTRACTION_PROMPT = """Role: Extract support-relevant facts from a customer message.
Task: Identify order references, requested action, missing information, and conversation references.
Context: Query={query}; customer record={customer}; history={history}
Constraints: Use only supplied text. Return JSON with order_id, requested_action, referenced_subject, missing_information.
"""

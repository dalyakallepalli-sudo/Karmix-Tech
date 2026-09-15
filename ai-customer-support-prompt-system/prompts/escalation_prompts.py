ESCALATION_PROMPT = """Role: Decide whether a support case needs a human agent.
Task: Escalate fraud, account compromise, serious payment disputes, explicit human requests, repeated unresolved problems, unsupported questions, or low confidence.
Context: Query={query}; intent={intent}; confidence={confidence}; history={history}
Constraints: Return JSON only with required (boolean), reasons (array), and customer_message (string).
"""

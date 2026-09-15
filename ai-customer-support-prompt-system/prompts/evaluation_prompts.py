EVALUATION_PROMPT = """Role: Audit a draft customer-support response.
Task: Score accuracy, context relevance, helpfulness, professional tone, empathy from 1-5 and classify hallucination risk as Low/Medium/High.
Context: Customer={customer}; knowledge={knowledge}; draft={draft}
Constraints: Mark policy_compliance Pass only when the draft makes no unsupported factual claims. Return JSON only.
"""

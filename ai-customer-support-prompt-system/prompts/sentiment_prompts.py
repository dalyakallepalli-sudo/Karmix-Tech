SENTIMENT_PROMPT = """Role: Detect the customer's emotional state.
Task: Choose Positive, Neutral, Confused, Frustrated, Angry, or Urgent.
Context: Query={query}; history={history}
Constraints: Return JSON only with sentiment, confidence, and cues. Do not infer protected traits.
"""

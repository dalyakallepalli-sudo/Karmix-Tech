# Architecture

The application has four layers:

1. **Streamlit UI**: selects a fictional customer, maintains session chat history, submits queries, and presents workflow state.
2. **Prompt workflow**: validates input, classifies intent, detects sentiment, retrieves relevant knowledge, detects escalation, and builds a grounded response prompt.
3. **AI adapter and fallback**: calls Gemini only when `GEMINI_API_KEY` is present; otherwise returns a deterministic safe response. API and malformed-response failures are caught.
4. **Evaluation**: checks response safety and produces structured accuracy, relevance, helpfulness, tone, empathy, hallucination-risk, and compliance fields.

Data is deliberately fictional and read from JSON. No real customer information is required. Conversation history exists only in the current Streamlit session.

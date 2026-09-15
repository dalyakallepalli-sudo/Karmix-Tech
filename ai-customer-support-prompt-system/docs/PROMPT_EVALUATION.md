# Prompt Evaluation Report

## Initial Prompt Approach
The initial concept was a broad instruction to answer customer questions. That approach was easy to write but did not force context use, structured decisions, or safe handling of missing facts.

## Problems Discovered
- Generic answers can ignore the selected customer and order.
- A model may infer tracking details or policies that were not supplied.
- Frustrated customers need a different tone from neutral requests.
- Some cases require a human rather than another generated answer.
- An API outage must not break the support experience.

## Before vs After
**Before:** `Answer the customer question.`

**After:** `You are a customer support assistant. Answer using only the supplied customer context and knowledge base. Do not invent information. If information is unavailable, explain that clearly and recommend the next appropriate action.`

## Final Strategy
The workflow separates intent, context, sentiment, retrieval, response generation, evaluation, and escalation. Each stage has a dedicated structured prompt module. The response prompt includes explicit anti-hallucination constraints and the evaluator checks policy compliance before display.

## Accuracy and Hallucination Prevention
Local tests verify that Rahul's delayed order response includes `ORD-1001`, that missing tracking data is not invented, and that unsupported questions produce a verified-information fallback. Knowledge records are labeled DEMO/FICTIONAL.

## Escalation Handling
Fraud, account compromise, explicit human requests, repeated unresolved issues, and unknown questions are flagged. The interface displays an Escalation Required indicator and a clear customer-facing next step.

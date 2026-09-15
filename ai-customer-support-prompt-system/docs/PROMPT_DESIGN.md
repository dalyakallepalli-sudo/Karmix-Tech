# Prompt Design

## Intent Classification
- **Purpose:** map a query to one supported intent.
- **Input:** query and recent history.
- **Output:** JSON intent, confidence, and reason.
- **Constraints:** choose one category and resolve follow-up references.

## Context Extraction
- **Purpose:** identify order IDs, requested actions, and missing information.
- **Input:** query, customer record, history.
- **Output:** JSON context fields.
- **Constraints:** never infer facts absent from the inputs.

## Sentiment Detection
- **Purpose:** identify positive, neutral, confused, frustrated, angry, or urgent tone.
- **Input:** query and history.
- **Output:** JSON sentiment, confidence, cues.
- **Constraints:** do not infer protected traits.

## Response Generation
- **Purpose:** produce a concise, professional, action-oriented answer.
- **Input:** query, intent, sentiment, customer context, knowledge excerpts, history.
- **Output:** plain-text response.
- **Constraints:** no invented status, tracking, amounts, policies, specifications, or completed actions.

## Evaluation
- **Purpose:** audit the draft before display.
- **Input:** customer context, knowledge, draft.
- **Output:** structured scores and compliance result.
- **Constraints:** unsupported claims increase hallucination risk.

## Escalation
- **Purpose:** identify cases needing a human.
- **Input:** query, intent, confidence, history.
- **Output:** required flag, reasons, customer-facing message.
- **Constraints:** escalate fraud, compromise, serious disputes, explicit human requests, repeated unresolved problems, and unsupported questions.

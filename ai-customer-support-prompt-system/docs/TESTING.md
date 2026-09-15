# Testing

The test suite is API-independent and uses fictional local data. It covers empty-input validation, response safety validation, intent categories, sentiment, escalation, context-aware order responses, prompt construction, knowledge-base retrieval, dataset size, and unknown-question fallback behavior.

The prompt dataset contains 15 representative queries, including delivery delays, returns, refunds, payment issues, account compromise, human escalation, FAQs, complaints, and an out-of-scope question.

Run:

```powershell
python -m pytest -q
```

Latest local result: **14 passed**.

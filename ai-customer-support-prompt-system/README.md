# AI Customer Support Prompt System

A portfolio-ready Karmix Tech Prompt Engineering Internship Project 2. This Streamlit application demonstrates a context-aware customer-support assistant that classifies intent, extracts context, retrieves fictional policy knowledge, generates a grounded answer, evaluates it, and detects human escalation.

## Problem Statement
Generic support chatbots often answer without enough customer context, invent unsupported details, or fail to recognize when a human agent is needed. This project uses a multi-step prompt workflow and explicit safety constraints to make responses accurate, useful, and transparent.

## Features
- Order, delivery, returns, refunds, payments, account, product, FAQ, complaint, and escalation workflows
- Fictional JSON customer and knowledge-base data
- Session conversation memory for follow-up questions
- Sentiment detection and empathetic response behavior
- Optional Google Gemini generation through the current `google-genai` SDK
- Safe deterministic fallback when the API key or network is unavailable
- Structured response evaluation and hallucination checks
- Workflow status display and safe inspection mode
- 15-query prompt test dataset and 14 automated tests

## Prompt Engineering Approach
The system uses role prompting, structured role/task/context/instructions/constraints/output templates, context injection, intent-specific retrieval, few-step orchestration, evaluation, anti-hallucination rules, and escalation detection. The model must use only the supplied customer record and knowledge-base excerpts and must say when information is unavailable.

## Architecture
```mermaid
flowchart LR
    User --> UI[Streamlit UI]
    UI --> Workflow[Prompt Workflow]
    Workflow --> Intent[Intent Detection]
    Workflow --> Context[Context Extraction]
    Workflow --> KB[Knowledge Retrieval]
    Workflow --> Gemini[Gemini or Safe Fallback]
    Gemini --> Evaluation[Response Evaluation]
    Evaluation --> Escalation[Escalation Detection]
    Escalation --> Final[Final Response]
```

## Project Structure
- `app.py`: Streamlit interface and session memory
- `prompts/`: dedicated prompt templates
- `services/prompt_workflow.py`: classification, sentiment, escalation, response orchestration
- `services/gemini_service.py`: optional Gemini adapter
- `services/knowledge_base.py`: fictional policy retrieval
- `services/evaluator.py`: response scoring
- `data/`: demo customer and knowledge-base JSON
- `tests/`: unit tests and 15-query dataset
- `docs/`: architecture, prompt design, testing, and evaluation documentation

## Installation
```powershell
python -m venv venv
venv\Scripts\activate
python -m pip install -r requirements.txt
```

## Environment Variables
Copy `.env.example` to `.env` and set:
```text
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=gemini-2.5-flash
```
The `.env` file is ignored by Git. The app works without a key using the safe local fallback.

## Run
```powershell
streamlit run app.py
```

## Test
```powershell
python -m pytest -q
```

## Example Queries
- `My package is late. What is happening?`
- `When will I get my refund?`
- `I was charged twice.`
- `I think someone accessed my account.`
- `Can I speak to a human?`
- `What are your support hours?`

## Screenshots
Add portfolio screenshots to `screenshots/` and link them here when available.

## Future Enhancements
RAG and vector search, CRM integration, analytics, multilingual support, voice support, advanced evaluation metrics, and deployment are future enhancements, not current features.

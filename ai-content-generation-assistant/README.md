# AI Content Generation Assistant

## Overview
AI Content Generation Assistant is a beginner-friendly Streamlit project that helps users create polished content for blogs, social media captions, LinkedIn posts, email, marketing copy, and product descriptions using structured prompting and Gemini AI.

## Problem Statement
Many beginners struggle to turn raw ideas into strong, structured content. Writing effective prompts is often the missing skill. This project demonstrates how carefully designed prompts can produce clearer and more useful results.

## Objective
To build a clean, real working AI assistant that:
- accepts user input,
- validates it,
- selects the correct content prompt,
- sends a structured prompt to Gemini,
- evaluates the result,
- and presents the output in a simple interface.

## Features
- Streamlit-based modern interface
- Support for six content types
- Structured prompt engineering workflow
- Gemini integration using the official Python SDK
- Fallback mode when Gemini is unavailable
- AI-assisted evaluation with scores
- Content improvement feature
- Session-based content history
- Beginner-friendly modular architecture

## Supported Content Types
- Blog
- Instagram Caption
- LinkedIn Post
- Marketing Copy
- Professional Email
- Product Description

## Prompt Engineering Approach
This project does not send raw user requests directly to the model. It uses a structured workflow with sections such as:
- Role
- Context
- Task
- Target audience
- Tone
- Requirements
- Constraints
- Output format
- Quality criteria

This makes the generated content more consistent, relevant, and easier to evaluate.

## Workflow
1. User enters content parameters
2. Input validation checks run
3. A content-type-specific prompt is selected
4. The prompt is built using structured instructions
5. Gemini generates the content
6. The result is evaluated
7. The final content is displayed to the user

## Architecture
The app is separated into modular layers:
- UI in app.py
- Prompt builders in prompts/
- Gemini integration in services/gemini_service.py
- Content orchestration in services/content_workflow.py
- Evaluation logic in services/evaluator.py
- Validation in utils/validators.py
- Data examples in data/

## Technologies Used
- Python 3.10+
- Streamlit
- Google Gemini (google-genai)
- python-dotenv
- pytest

## Project Structure
- app.py
- prompts/
- services/
- utils/
- data/
- tests/
- docs/

## Installation
Create a virtual environment:

python -m venv .venv

On Windows:

.venv\Scripts\activate

Install dependencies:

pip install -r requirements.txt

Create a local environment file:

GEMINI_API_KEY=your_api_key_here

Run the app:

streamlit run app.py

## Testing
Run:

pytest -q

## Example Use Cases
- Write a blog about learning Python
- Create an Instagram caption for a skincare product
- Draft a LinkedIn post about an internship
- Generate email outreach copy
- Write product description for a reusable bottle
- Create marketing copy for a productivity app

## Screenshots
Add screenshots to screenshots/ before presenting the project.

## Future Improvements
- RAG for contextual content generation
- More content templates
- Better prompt evaluation logic
- User authentication
- Persistent database
- Multilingual content generation
- Deployment

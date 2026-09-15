# Architecture

## Application architecture
The project follows a simple and beginner-friendly modular layout.

- app.py contains the Streamlit interface.
- prompts/ contains prompt-building logic for each content type.
- services/ manages orchestration, Gemini access, and evaluation.
- utils/ contains validation and helper routines.
- data/ contains sample JSON inputs and templates.
- tests/ contains automated checks for prompts, validation, workflow, and evaluation.

## Main components
### UI layer
The Streamlit interface collects user input and presents generated content, evaluation results, prompt preview, and history.

### Prompt layer
Each content type has a dedicated builder function. These functions follow a structured prompt pattern with role, context, task, audience, tone, requirements, constraints, output format, and quality criteria.

### Workflow layer
The content workflow validates input, builds the correct prompt, sends it to Gemini, evaluates the output, and returns the final result.

### Gemini service layer
This layer reads the API key from the environment and calls the Google GenAI SDK. If the service fails, it switches to a deterministic fallback response.

## Data flow
1. User selects content type and enters details.
2. Validation checks ensure the request is acceptable.
3. The workflow selects the matching prompt builder.
4. A structured prompt is created.
5. Gemini generates content.
6. The result is evaluated.
7. Output is displayed in the interface.

## Prompt workflow
User Input -> Input Validation -> Content Type Detection -> Context Preparation -> Prompt Template Selection -> Structured Prompt Construction -> Gemini Content Generation -> Content Quality Evaluation -> Final Content

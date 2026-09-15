# Testing

## How to run tests
From the project root run:

pytest -q

## What is tested
The project includes tests for:
- prompt generation
- blog prompt
- Instagram prompt
- LinkedIn prompt
- email prompt
- marketing prompt
- product prompt
- input validation logic
- workflow handling
- fallback behavior
- evaluation logic

## Expected results
- Prompt builder tests should confirm required sections exist.
- Validation tests should reject malformed input.
- Workflow tests should handle valid and invalid requests.
- Fallback tests should ensure the app does not crash without Gemini API credentials.
- Evaluation tests should return score values between 1 and 10.

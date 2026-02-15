# SOP: Local Test Case Generation
**Version:** 1.0
**Status:** ACTIVE

## 🎯 Goal
Generate a deterministic, JSON-structured test suite from arbitrary user input (text or code) using a local Ollama instance.

## 📥 Inputs
- `user_input` (string): The feature description or code snippet.
- `model` (string): Default is `llama3.2`.

## ⚙️ Logic Flow
1. **Validation**: Ensure `user_input` is not empty.
2. **Template Wrapping**: Wrap input in the `Senior QA Engineer` prompt template defined in the codebase.
3. **LLM Request**: 
    - Call the local Ollama API (`/api/generate`).
    - Enforce `format: json`.
    - Set `stream: false`.
4. **Post-Processing**:
    - Parse stringified JSON response from Ollama.
    - Validate against the schema defined in `gemini.md`.

## 📤 Outputs
- Validated JSON object containing `test_suite_name` and an array of `test_cases`.

## 🚨 Edge Cases & Constraints
- **Timeout**: LLM may take >30s for complex inputs.
- **Malformed JSON**: If Ollama fails JSON enforcement, retry once or return an error SOP.
- **Empty Logic**: If `user_input` is gibbereless, the LLM should still return an empty test suite schema rather than failing.

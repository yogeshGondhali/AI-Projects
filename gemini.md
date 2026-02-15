# Gemini - Project Constitution

## Data Schemas

### Request Schema (UI -> Ollama)
```json
{
  "model": "llama3.2",
  "prompt": "string", 
  "stream": false,
  "format": "json"
}
```

### Test Case JSON Schema (Ollama -> UI)
The system expects LLM to return an object matching this structure:
```json
{
  "test_suite_name": "string",
  "test_cases": [
    {
      "id": "TC-001",
      "title": "string",
      "priority": "High | Medium | Low",
      "preconditions": "string",
      "steps": ["string"],
      "expected_result": "string",
      "type": "Positive | Negative | Edge Case"
    }
  ]
}
```

## Behavioral Rules
- **Formatting**: All outputs must be valid JSON strings using the `format: json` parameter in the Ollama API.
- **Template Logic**: User input will be wrapped in a pre-defined system prompt stored in the code.
- **Local First**: No external APIs other than the local Ollama instance (localhost:11434).
- **Aesthetics**: UI must be a premium Chat interface with real-time feedback.

## Architectural Invariants
- **Frontend**: Vanilla HTML, CSS, Javascript (Single Page Application style).
- **Backend**: Python (FastAPI) acting as a middleware for Ollama.
- **LLM**: Local Ollama instance running `llama3.2`.
- **Stateless**: No database; data is processed per request.
- **Communication**: Frontend <-> FastAPI <-> Ollama.

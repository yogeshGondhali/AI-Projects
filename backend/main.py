from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import json
from tools.ollama_client import call_ollama

app = FastAPI()

# Enable CORS for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class TestRequest(BaseModel):
    user_input: str

# Defined in Architecture SOP Layer 1
PROMPT_TEMPLATE = """
As a senior QA Engineer, generate a comprehensive set of test cases for the following feature/code description:

```
{input}
```

Instructions:
1. Include Positive, Negative, and Edge Cases.
2. Ensure clear Title, Pre-conditions, and Steps.
3. Your response MUST be strictly in JSON format according to this schema:
{{
  "test_suite_name": "Friendly Name of the Feature",
  "test_cases": [
    {{
      "id": "TC-001",
      "title": "Clear concise title",
      "priority": "High | Medium | Low",
      "preconditions": "What's needed before starting",
      "steps": ["Step 1", "Step 2"],
      "expected_result": "What success looks like",
      "type": "Positive | Negative | Edge Case"
    }}
  ]
}}
"""

@app.post("/generate-tests")
async def generate_tests(request: TestRequest):
    # Layer 2: Navigation - Route input to logic flow
    if not request.user_input.strip():
        raise HTTPException(status_code=400, detail="Input cannot be empty")

    formatted_prompt = PROMPT_TEMPLATE.format(input=request.user_input)
    
    # Layer 3: Tools - Call atomic tool
    try:
        result = call_ollama(formatted_prompt)
        
        if "error" in result:
            print(f"❌ Ollama Error: {result['error']}")
            raise HTTPException(status_code=500, detail=result["error"])
            
        # Layer 1: SOP Compliance - Parse and validate internal logic
        llm_response_str = result.get("response", "")
        print(f"📝 Raw LLM Response: {llm_response_str}")
        
        test_cases_json = json.loads(llm_response_str)
        return test_cases_json
        
    except json.JSONDecodeError as e:
        print(f"❌ JSON Decode Error: {str(e)}")
        print(f"Raw string that failed: {llm_response_str}")
        raise HTTPException(status_code=500, detail="LLM failed to generate valid JSON")
    except Exception as e:
        print(f"❌ Unexpected Error: {str(e)}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

import os

class SaveRequest(BaseModel):
    category: str
    suite: dict

@app.post("/save-suite")
async def save_suite(request: SaveRequest):
    # Ensure exports directory exists
    export_path = os.path.join(os.getcwd(), "exports", request.category)
    os.makedirs(export_path, exist_ok=True)
    
    filename = f"{request.suite.get('test_suite_name', 'suite').replace(' ', '_')}.json"
    file_full_path = os.path.join(export_path, filename)
    
    try:
        with open(file_full_path, "w") as f:
            json.dump(request.suite, f, indent=2)
        return {"status": "saved", "path": file_full_path}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

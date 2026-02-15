import requests
import json
import os

OLLAMA_URL = os.getenv("OLLAMA_URL", "http://localhost:11434/api/generate")

def call_ollama(prompt, model="llama3.2", format="json"):
    """
    Atomic tool to communicate with Ollama.
    """
    payload = {
        "model": model,
        "prompt": prompt,
        "stream": False,
        "format": format
    }
    
    try:
        response = requests.post(OLLAMA_URL, json=payload, timeout=300)
        response.raise_for_status()
        return response.json()
    except Exception as e:
        return {"error": str(e)}

if __name__ == "__main__":
    # Test execution
    test_prompt = "Say hello in JSON"
    print(call_ollama(test_prompt))

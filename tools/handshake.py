import requests
import json

OLLAMA_URL = "http://localhost:11434/api/generate"

def verify_link():
    print("🔄 Testing Link: Python -> Ollama (llama3.2)...")
    payload = {
        "model": "llama3.2",
        "prompt": "Respond with the word 'READY' in JSON format: {'status': 'READY'}",
        "stream": False,
        "format": "json"
    }
    
    try:
        response = requests.post(OLLAMA_URL, json=payload, timeout=30)
        response.raise_for_status()
        result = response.json()
        
        # Ollama returns the response inside a 'response' key as a string
        llm_response = json.loads(result.get("response", "{}"))
        
        if llm_response.get("status") == "READY":
            print("✅ Link Verified: Ollama is responding correctly in JSON.")
            return True
        else:
            print(f"⚠️ Link Warning: Unexpected response: {llm_response}")
            return False
            
    except Exception as e:
        print(f"❌ Link Failed: {str(e)}")
        return False

if __name__ == "__main__":
    verify_link()

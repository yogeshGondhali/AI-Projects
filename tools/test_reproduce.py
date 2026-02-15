import requests

url = "http://localhost:8000/generate-tests"
payload = {
    "user_input": "Create a Testcases for the login page with the app.vwo.com where we have the email id, password, 'remember me' button, and a submit button. Whenever an invalid error comes in, you will get 'you have entered an invalid [credentials]'. But if the positive test case, you will be navigated to dashboard."
}

try:
    print("🚀 Sending test request...")
    response = requests.post(url, json=payload, timeout=120)
    print(f"Status: {response.status_code}")
    print(response.text)
except Exception as e:
    print(f"Error: {e}")

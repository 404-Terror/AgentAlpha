import requests
import json

OLLAMA_URL = "http://localhost:11434/api/generate"

def llm_reason(context: dict):
    prompt = f"""
You are a trading decision AI.
Given signals below, return JSON only.

Signals:
{json.dumps(context, indent=2)}

Respond format:
{{
  "action": "BUY|SELL|HOLD",
  "confidence": 0-1,
  "reasoning": []
}}
"""

    res = requests.post(
        OLLAMA_URL,
        json={
            "model": "llama3",
            "prompt": prompt,
            "stream": False
        }
    )

    return json.loads(res.json()["response"])

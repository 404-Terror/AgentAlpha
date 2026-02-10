from .base import BaseAgent

class RiskAgent(BaseAgent):
    name = "RiskAgent"
    weight = 0.3

    def analyze(self, signals):
        if signals["volatility"] == "HIGH":
            return {"signal": "RISKY", "score": -1}
        return {"signal": "SAFE", "score": 1}

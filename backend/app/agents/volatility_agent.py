import numpy as np
from .base import BaseAgent

class VolatilityAgent(BaseAgent):
    name = "VolatilityAgent"
    weight = 0.3

    def analyze(self, df):
        close = df["Close"].dropna()
        if len(close) < 2:
            return {"signal": "MEDIUM", "score": 0}
        
        vol = float(np.std(close.pct_change().dropna()))
        if vol > 0.03:
            return {"signal": "HIGH", "score": -1}
        elif vol < 0.01:
            return {"signal": "LOW", "score": 1}
        return {"signal": "MEDIUM", "score": 0}

from .base import BaseAgent

class TrendAgent(BaseAgent):
    name = "TrendAgent"
    weight = 0.4

    def analyze(self, df):
        close = df["Close"].dropna()
        if len(close) < 30:
            return {"signal": "NEUTRAL", "score": 0}
        
        short = float(close.rolling(10).mean().iloc[-1])
        long = float(close.rolling(30).mean().iloc[-1])

        if short > long:
            return {"signal": "BULLISH", "score": 1}
        elif short < long:
            return {"signal": "BEARISH", "score": -1}
        return {"signal": "NEUTRAL", "score": 0}

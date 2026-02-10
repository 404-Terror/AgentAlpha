from .agents.trend_agent import TrendAgent
from .agents.volatility_agent import VolatilityAgent
from .agents.risk_agent import RiskAgent
from .llm.ollama_client import llm_reason

class Orchestrator:
    def __init__(self):
        self.trend = TrendAgent()
        self.vol = VolatilityAgent()
        self.risk = RiskAgent()

    def decide(self, df):
        trend = self.trend.analyze(df)
        vol = self.vol.analyze(df)
        risk = self.risk.analyze({"volatility": vol["signal"]})

        context = {
            "trend": trend,
            "volatility": vol,
            "risk": risk
        }

        llm_decision = llm_reason(context)

        return {
            "agents": context,
            "decision": llm_decision
        }

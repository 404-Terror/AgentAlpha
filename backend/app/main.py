from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .services.market_data import fetch_data
from .orchestrator import Orchestrator

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

engine = Orchestrator()

@app.get("/analyze/{symbol}")
def analyze(symbol: str):
    df = fetch_data(symbol)
    result = engine.decide(df)
    return {
        "symbol": symbol,
        "result": result,
        "prices": df["Close"].tail(30).tolist()
    }

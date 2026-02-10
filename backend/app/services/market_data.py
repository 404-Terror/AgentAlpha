import pandas as pd
import numpy as np
import sys

def fetch_data(symbol: str, period="100d"):
    """
    Fetch market data for a stock symbol.
    Tries to use yfinance for real data, falls back to synthetic data on error.
    """
    try:
        import yfinance as yf
        df = yf.download(symbol, period=period, progress=False)
    
        
        if df.empty or len(df) < 20:
            raise ValueError(f"Insufficient data for {symbol}: got {len(df) if not df.empty else 0} rows")
        
        if isinstance(df.columns, pd.MultiIndex):
            df.columns = [col[0] for col in df.columns]
        
        if isinstance(df, pd.Series):
            df = df.to_frame(name='Close')
        price_column = None
        if "Close" in df.columns:
            price_column = "Close"
        elif "Adj Close" in df.columns:
            price_column = "Adj Close"
            df["Close"] = df["Adj Close"]
        elif "close" in df.columns:
            price_column = "close"
            df["Close"] = df["close"]
        elif len(df.columns) > 0:
            for col in df.columns:
                if pd.api.types.is_numeric_dtype(df[col]):
                    price_column = col
                    df["Close"] = df[col]
                    break
        
        if price_column is None:
            raise ValueError(f"No price data available for {symbol}. Columns: {df.columns.tolist()}")
        
        df = df.dropna(subset=["Close"])
        
        current_price = float(df['Close'].iloc[-1])
        # print(f"[DEBUG] Successfully fetched real data for {symbol}: {len(df)} rows, current price: ${current_price:.2f}", file=sys.stderr)
        return df
    
    except Exception as e:
        import traceback
        #print(f"[WARNING] Could not fetch real data for {symbol}: {type(e).__name__}: {e}", file=sys.stderr)
        traceback.print_exc(file=sys.stderr)
        #print(f"[INFO] Using synthetic data for {symbol}...", file=sys.stderr)
        return _generate_synthetic_data(symbol)


def _generate_synthetic_data(symbol: str) -> pd.DataFrame:
    np.random.seed(hash(symbol) % 2**32)
    dates = pd.date_range(end='today', periods=100)
    
    initial_price = 120
    returns = np.random.normal(0.0005, 0.015, 100)
    prices = initial_price * (1 + returns).cumprod()
    uptrend = np.linspace(0, 5, 100)
    prices = prices + uptrend
    prices = np.maximum(prices, initial_price * 0.8)
    
    data = {
        'Open': prices * np.random.uniform(0.98, 1.02, 100),
        'High': prices * np.random.uniform(1.00, 1.05, 100),
        'Low': prices * np.random.uniform(0.95, 1.00, 100),
        'Close': prices,
        'Volume': np.random.uniform(1000000, 5000000, 100)
    }
    
    df = pd.DataFrame(data, index=dates)
    df.index.name = 'Date'
    return df






"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Chart from "./components/Chart";
import AgentPanel from "./components/AgentPanel";

export default function Home() {
  const [data, setData] = useState<any>(null);
  const [symbol, setSymbol] = useState("AAPL");
  const [inputSymbol, setInputSymbol] = useState("AAPL");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const popularStocks = ["AAPL", "GOOGL", "MSFT", "TSLA", "AMZN", "META", "NVDA", "BA"];

  const fetchData = async (stockSymbol: string) => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(`http://localhost:8000/analyze/${stockSymbol.toUpperCase()}`);
      setData(res.data);
      setSymbol(stockSymbol.toUpperCase());

      // Add to recent searches
      const updatedRecent = [stockSymbol.toUpperCase(), ...recentSearches.filter(s => s !== stockSymbol.toUpperCase())].slice(0, 5);
      setRecentSearches(updatedRecent);
      localStorage.setItem("recentSearches", JSON.stringify(updatedRecent));
    } catch (err: any) {
      setError(`Failed to fetch data for ${stockSymbol}. Please try again.`);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const saved = localStorage.getItem("recentSearches");
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
    fetchData("AAPL");
  }, []);

  const handleSearch = (e: React.FormEvent | React.MouseEvent) => {
    e.preventDefault?.();
    if (inputSymbol.trim()) {
      fetchData(inputSymbol);
      setShowSuggestions(false);
    }
  };

  const handleQuickSearch = (stockSymbol: string) => {
    setInputSymbol(stockSymbol);
    fetchData(stockSymbol);
    setShowSuggestions(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setShowSuggestions(false);
    }
  };

  const suggestions = showSuggestions
    ? [
        ...recentSearches.map(s => ({ text: s, label: "Recent" })),
        ...popularStocks.filter(s => !recentSearches.includes(s)).map(s => ({ text: s, label: "Popular" })),
      ].slice(0, 8)
    : [];

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #a0b3967c 0%, #764ba2 100%)" }}>
      <div style={{ padding: "40px 20px", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "40px" }}>
          <h1 style={{ color: "white", fontSize: "40px", fontWeight: "bold", marginBottom: "10px" }}>
            <img src="/logo.svg" alt="AgentAlpha logo" height={80} />
          </h1>
        </div>

        <div style={{ marginBottom: "40px", position: "relative" }}>
          <form onSubmit={handleSearch}>
            <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
              <div style={{ flex: 1, position: "relative" }}>
                <input
                  type="text"
                  value={inputSymbol}
                  onChange={(e) => {
                    setInputSymbol(e.target.value.toUpperCase());
                    setShowSuggestions(true);
                  }}
                  onKeyDown={handleKeyDown}
                  onFocus={() => setShowSuggestions(true)}
                  placeholder="Enter stock symbol (e.g., AAPL, GOOGL, MSFT)"
                  style={{
                    width: "100%",
                    padding: "14px 16px",
                    fontSize: "16px",
                    border: "none",
                    borderRadius: "8px",
                    outline: "none",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                    transition: "all 0.3s",
                    background: "white",
                  }}
                />

                {showSuggestions && suggestions.length > 0 && (
                  <div
                    style={{
                      position: "absolute",
                      top: "100%",
                      left: 0,
                      right: 0,
                      background: "white",
                      borderRadius: "8px",
                      boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
                      marginTop: "8px",
                      zIndex: 1000,
                      overflow: "hidden",
                    }}
                  >
                    {suggestions.map((suggestion, index) => (
                      <div
                        key={index}
                        onClick={() => handleQuickSearch(suggestion.text)}
                        style={{
                          padding: "12px 16px",
                          cursor: "pointer",
                          borderBottom: index < suggestions.length - 1 ? "1px solid #eee" : "none",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          transition: "background 0.2s",
                          background: "white",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = "#f5f5f5";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "white";
                        }}
                      >
                        <span style={{ fontWeight: "bold", color: "#333" }}>
                          {suggestion.text}
                        </span>
                        <span style={{ fontSize: "12px", color: "#999" }}>
                          {suggestion.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  padding: "14px 28px",
                  fontSize: "16px",
                  fontWeight: "bold",
                  background: loading ? "#ff9999" : "#ff6b6b",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: loading ? "not-allowed" : "pointer",
                  transition: "all 0.3s",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                }}
                onMouseEnter={(e) => !loading && (e.currentTarget.style.background = "#ff5252")}
                onMouseLeave={(e) => !loading && (e.currentTarget.style.background = "#ff6b6b")}
              >
                {loading ? "Analyzing..." : "Analyze"}
              </button>
            </div>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
              <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", marginRight: "8px" }}>
                Quick picks:
              </span>
              {popularStocks.map((stock) => (
                <button
                  key={stock}
                  type="button"
                  onClick={() => handleQuickSearch(stock)}
                  disabled={loading}
                  style={{
                    padding: "8px 16px",
                    fontSize: "13px",
                    fontWeight: "bold",
                    background: symbol === stock ? "#ff6b6b" : "rgba(255,255,255,0.2)",
                    color: "white",
                    border: "1px solid rgba(255,255,255,0.3)",
                    borderRadius: "20px",
                    cursor: loading ? "not-allowed" : "pointer",
                    transition: "all 0.3s",
                    opacity: loading ? 0.6 : 1,
                  }}
                  onMouseEnter={(e) => !loading && (e.currentTarget.style.background = "rgba(255,255,255,0.3)")}
                  onMouseLeave={(e) => !loading && (e.currentTarget.style.background = symbol === stock ? "#ff6b6b" : "rgba(255,255,255,0.2)")}
                >
                  {stock}
                </button>
              ))}
            </div>
          </form>
        </div>


        {error && (
          <div style={{
            background: "#ff6b6b",
            color: "white",
            padding: "12px 16px",
            borderRadius: "8px",
            marginBottom: "20px",
            fontSize: "14px",
          }}>
            {error}
          </div>
        )}
        {loading && (
          <div style={{
            background: "white",
            padding: "40px",
            borderRadius: "12px",
            textAlign: "center",
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
          }}>
            <p style={{ fontSize: "18px", color: "#667eea", fontWeight: "bold" }}>
              Loading analysis for {inputSymbol}...
            </p>
          </div>
        )}

        {data && !loading && (
          <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
            <div style={{
              background: "white",
              padding: "30px",
              borderRadius: "12px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
            }}>
              <div style={{ marginBottom: "20px" }}>
                <h2 style={{ fontSize: "32px", color: "#667eea", marginBottom: "15px" }}>
                  {data.symbol}
                </h2>
                <div style={{
                  display: "inline-block",
                  background: data.result.decision.action.toUpperCase() === "BUY" ? "#22c55e" : 
                             data.result.decision.action.toUpperCase() === "SELL" ? "#ef4444" : 
                             "#f59e0b",
                  color: "white",
                  padding: "12px 24px",
                  borderRadius: "20px",
                  fontSize: "16px",
                  fontWeight: "bold",
                  boxShadow: `0 4px 15px ${
                    data.result.decision.action.toUpperCase() === "BUY" ? "rgba(34, 197, 94, 0.3)" :
                    data.result.decision.action.toUpperCase() === "SELL" ? "rgba(239, 68, 68, 0.3)" :
                    "rgba(245, 158, 11, 0.3)"
                  }`,
                  transition: "all 0.3s",
                }}>
                  {data.result.decision.action.toUpperCase() === "BUY" ? "Decision: BUY" : 
                   data.result.decision.action.toUpperCase() === "SELL" ? "Decision: SELL" : 
                   "⏸️ HOLD"}
                </div>
              </div>
            </div>
            <div style={{
              background: "white",
              padding: "30px",
              borderRadius: "12px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
            }}>
              <h3 style={{ fontSize: "20px", color: "#333", marginBottom: "20px", fontWeight: "bold" }}>
                Price Trend (Last 30 Days)
              </h3>
              <Chart prices={data.prices} />
            </div>
            <div style={{
              background: "white",
              padding: "30px",
              borderRadius: "12px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
            }}>
              <h3 style={{ fontSize: "20px", color: "#333", marginBottom: "20px", fontWeight: "bold" }}>
                Agent Analysis
              </h3>
              <AgentPanel agents={data.result.agents} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

export default function AgentPanel({ agents }: any) {
  const agents_list = [
    { name: "Trend Agent", key: "trend", color: "#667eea" },
    { name: "Volatility Agent", key: "volatility", color: "#764ba2" },
    { name: "Risk Agent", key: "risk", color: "#f093fb" },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
      {agents_list.map((agent) => {
        const agentData = agents[agent.key];
        if (!agentData) return null;

        return (
          <div
            key={agent.key}
            style={{
              background: "linear-gradient(135deg, " + agent.color + "20, " + agent.color + "10)",
              border: `2px solid ${agent.color}`,
              borderRadius: "12px",
              padding: "20px",
              transition: "transform 0.3s, box-shadow 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = `0 10px 25px ${agent.color}40`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <h4 style={{ color: agent.color, fontSize: "18px", fontWeight: "bold", marginBottom: "15px" }}>
              {agent.name}
            </h4>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {typeof agentData === "object" && agentData !== null ? (
                Object.entries(agentData).map(([key, value]) => (
                  <div key={key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ color: "#666", fontSize: "14px", textTransform: "capitalize" }}>
                      {key.replace(/_/g, " ")}:
                    </span>
                    <span
                      style={{
                        color: agent.color,
                        fontWeight: "bold",
                        fontSize: "14px",
                        background: "white",
                        padding: "4px 12px",
                        borderRadius: "6px",
                      }}
                    >
                      {typeof value === "number" ? value.toFixed(2) : String(value)}
                    </span>
                  </div>
                ))
              ) : (
                <p style={{ color: "#999", fontSize: "14px" }}>{String(agentData)}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}



import React, { useState } from "react";

export default function App() {
  const prompts = [
    {
      title: "Daily Pre-Market Briefing",
      template: `Give me a pre-market briefing for today:
• Futures (ES, NQ)
• Biggest earnings
• Key news
• Sector strength
• My tickers: NVDA, AMD, SOUN, COIN, TSLA, SHOP, UNCY, APLD
• Opportunities for dip buys
• LEAP setups
Format like a trader.`
    },
    {
      title: "Trade Setup Generator",
      template: `Analyze this ticker for a trade setup:
Ticker: AMD
Give me:
• Trend
• Key support/resistance
• Volume
• Best options strike + expiration
• Ideal entry
• Stop loss
• Price target.`
    },
    {
      title: "LEAP Planner ($300 budget)",
      template: `Create a LEAP options plan for ticker NVDA with a $300 per-trade budget.
Give me:
• Best expiration
• Strike
• Entry triggers
• When to scale in
• When to trim profits.`
    }
  ];

  const [selected, setSelected] = useState(null);

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif", color: "white", background: "#0B0B0B", minHeight: "100vh" }}>
      <h1 style={{ fontSize: 24, marginBottom: 20 }}>Modou Trading Copilot Mini</h1>

      {prompts.map((p, idx) => (
        <div key={idx} style={{ marginBottom: 20 }}>
          <button
            style={{
              width: "100%",
              padding: 12,
              borderRadius: 8,
              border: "1px solid #333",
              background: "#111",
              color: "white",
              textAlign: "left"
            }}
            onClick={() => setSelected(p)}
          >
            {p.title}
          </button>
        </div>
      ))}

      {selected && (
        <div style={{ marginTop: 20, padding: 15, background: "#111", borderRadius: 8, border: "1px solid #444" }}>
          <h2 style={{ marginBottom: 10 }}>{selected.title}</h2>
          <pre style={{ whiteSpace: "pre-wrap" }}>{selected.template}</pre>
        </div>
      )}
    </div>
  );
}
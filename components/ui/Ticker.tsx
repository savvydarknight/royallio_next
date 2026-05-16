"use client";

import { useLiveData, buildTickerItems } from "@/lib/useLiveData";

export function Ticker() {
  const live = useLiveData();
  const TICKER_ITEMS = buildTickerItems(live.crypto, live.stocks, live.indices);
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[1001] overflow-hidden flex items-center"
      style={{
        height: "32px",
        background: "var(--ink-2)",
        borderBottom: "1px solid var(--border)",
      }}
      role="marquee"
      aria-label="Live market data"
    >
      {/* Fade edges */}
      <div
        className="absolute inset-y-0 left-0 w-16 z-10 pointer-events-none"
        style={{ background: "linear-gradient(90deg, var(--ink-2), transparent)" }}
      />
      <div
        className="absolute inset-y-0 right-0 w-16 z-10 pointer-events-none"
        style={{ background: "linear-gradient(-90deg, var(--ink-2), transparent)" }}
      />

      <div
        className="ticker-track flex items-center whitespace-nowrap will-change-transform"
        style={{ animation: "ticker 55s linear infinite" }}
      >
        {doubled.map((item, i) => (
          <div key={i} className="flex items-center gap-2 px-5 flex-shrink-0" style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem" }}>
            <span style={{ color: "var(--bone-3)" }}>{item.s}</span>
            <span style={{ color: "var(--bone)", fontWeight: 500 }}>{item.v}</span>
            <span style={{ color: item.u ? "var(--jade)" : "var(--crimson)", fontWeight: 600 }}>
              {item.u ? "▲" : "▼"} {item.p}
            </span>
            <span style={{ color: "var(--bone-4)", padding: "0 4px" }}>·</span>
          </div>
        ))}
      </div>
    </div>
  );
}

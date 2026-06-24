"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useLiveData } from "@/lib/useLiveData";
import { Flag } from "@/components/ui/Flag";
import { CoinIcon } from "@/components/ui/Icons";

interface MarketRow {
  id: string;
  flag: string;
  name: string;
  sub: string;
}

const PANEL_MARKETS: MarketRow[] = [
  { id: "NSE",  flag: "KE", name: "NSE 20",      sub: "Nairobi" },
  { id: "JSE",  flag: "ZA", name: "JSE Top 40",  sub: "Johannesburg" },
  { id: "EGX",  flag: "EG", name: "EGX 30",      sub: "Cairo" },
  { id: "NGX",  flag: "NG", name: "NGX All",     sub: "Lagos" },
  { id: "BTC",  flag: "₿",   name: "Bitcoin",     sub: "BTC/USD" },
  { id: "GOLD", flag: "AU",  name: "Gold Spot",   sub: "XAU/USD" },
];

const AI_LINES = [
  ['› <span style="color:var(--jade);font-weight:600\">NSE:SCOM</span> — bullish breakout, RSI 68'],
  ['› <span style="color:var(--amber,#FFB347);font-weight:600\">BRENT</span> — resistance at $84.20, monitor closely'],
  ['› <span style="color:var(--jade);font-weight:600\">NGX:GTCO</span> — earnings beat +12%, strong signal'],
  ['› Portfolio risk score: <span style="color:var(--jade);font-weight:600\">LOW</span> (28/100)'],
  ['› EM equities: positive macro outlook for Q2/Q3'],
  ['› <span style="color:var(--jade);font-weight:600\">JSE:MTN</span> — support bounce + momentum confirmed'],
  ['› <span style="color:var(--amber,#FFB347);font-weight:600\">XAU/USD</span> — approaching $2,350 resistance zone'],
];

function fmt(n: number): string {
  if (n >= 1000) return n.toLocaleString("en-US", { maximumFractionDigits: 2 });
  return n.toFixed(2);
}

export function LivePanel() {
  const live = useLiveData();
  const [values, setValues] = useState<Record<string, { val: number; pct: number; up: boolean }>>(() => {
    const init: Record<string, { val: number; pct: number; up: boolean }> = {};
    PANEL_MARKETS.forEach((m) => {
      init[m.id] = { val: 0, pct: 0, up: true };
    });
    return init;
  });

  const [aiLine, setAiLine] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const aiRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Update values from live data
  useEffect(() => {
    const next: Record<string, { val: number; pct: number; up: boolean }> = {};

    // NSE, JSE, EGX, NGX from indices
    live.indices.forEach((idx) => {
      if (idx.id === "NSE") next.NSE = { val: idx.val, pct: idx.pct, up: idx.up };
      if (idx.id === "JSE") next.JSE = { val: idx.val, pct: idx.pct, up: idx.up };
      if (idx.id === "EGX") next.EGX = { val: idx.val, pct: idx.pct, up: idx.up };
      if (idx.id === "NGX") next.NGX = { val: idx.val, pct: idx.pct, up: idx.up };
    });

    // BTC from crypto
    live.crypto.forEach((c) => {
      if (c.sym === "BTC") next.BTC = { val: c.pnum, pct: parseFloat(c.pct), up: c.up };
    });

    // GOLD from forex (XAU/USD)
    live.forex.forEach((f) => {
      if (f.pair === "XAU/USD") {
        const bid = parseFloat(f.bid);
        next.GOLD = { val: bid, pct: parseFloat(f.pct), up: f.up };
      }
    });

    setValues(next);
  }, [live]);

  // AI line rotation
  useEffect(() => {
    const cycleAI = () => {
      setAiLine((i) => (i + 1) % AI_LINES.length);
      aiRef.current = setTimeout(cycleAI, 3400);
    };
    aiRef.current = setTimeout(cycleAI, 3400);

    return () => {
      if (aiRef.current) clearTimeout(aiRef.current);
    };
  }, []);

  const s = {
    mono: { fontFamily: "var(--font-mono)" } as React.CSSProperties,
    display: { fontFamily: "var(--font-clash)" } as React.CSSProperties,
  };

  return (
    <div style={{
      background: "var(--ink-2)", border: "1px solid var(--border)",
      borderRadius: 20, padding: 22, position: "relative", overflow: "hidden",
    }}>
      {/* top jade line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 1,
        background: "linear-gradient(90deg, transparent, var(--jade), transparent)",
      }} />

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <span style={{ ...s.mono, fontSize: "0.63rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--bone-3)" }}>
          Live Markets
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 6, ...s.mono, fontSize: "0.63rem", fontWeight: 600, letterSpacing: "0.08em", color: "var(--jade)" }}>
          <span className="pulse-dot" />
          LIVE
        </div>
      </div>

      {/* Market rows */}
      {PANEL_MARKETS.map((m) => {
        const data = values[m.id] || { val: 0, pct: 0, up: true };
        return (
          <div key={m.id} style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "8px 0", borderBottom: "1px solid var(--border)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{
                width: 28, height: 28, borderRadius: 6, background: "var(--ink-3)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "0.85rem", flexShrink: 0,
              }}>
                {m.id === "BTC" ? <span style={{ fontSize: "0.95rem", color: "var(--amber,#FFB347)", fontWeight: 700 }}>₿</span>
                  : m.id === "GOLD" ? <CoinIcon size={16} style={{ color: "var(--amber,#FFB347)" }} />
                  : <Flag code={m.flag} size={22} />}
              </div>
              <div>
                <div style={{ ...s.display, fontSize: "0.82rem", fontWeight: 600, color: "var(--bone)" }}>{m.name}</div>
                <div style={{ ...s.mono, fontSize: "0.65rem", color: "var(--bone-3)" }}>{m.sub}</div>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ ...s.mono, fontSize: "0.86rem", fontWeight: 600, color: "var(--bone)", transition: "color 0.3s" }}>
                {fmt(data.val)}
              </div>
              <div style={{ ...s.mono, fontSize: "0.7rem", fontWeight: 600, color: data.up ? "var(--jade)" : "var(--crimson,#FF4757)", transition: "color 0.3s" }}>
                {data.up ? "▲" : "▼"} {Math.abs(data.pct).toFixed(2)}%
              </div>
            </div>
          </div>
        );
      })}

      {/* AI Scanner */}
      <div style={{
        background: "var(--ink-3)", borderRadius: 8, padding: "11px 13px",
        margin: "12px 0", position: "relative", overflow: "hidden",
      }}>
        <div className="scan-line" style={{
          position: "absolute", left: 0, right: 0, height: 1,
          background: "linear-gradient(90deg, transparent, var(--jade), transparent)",
        }} />
        <div style={{ ...s.mono, fontSize: "0.59rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--jade)", marginBottom: 5 }}>
          ◈ Royallio AI · Live Signal
        </div>
        <div
          style={{ ...s.mono, fontSize: "0.74rem", color: "var(--bone-2)" }}
          dangerouslySetInnerHTML={{ __html: AI_LINES[aiLine][0] + '<span class="blink"></span>' }}
        />
      </div>

      <Link href="/markets" style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        width: "100%", padding: "8px 16px", borderRadius: 7, marginTop: 11,
        background: "var(--ink-3)", border: "1px solid var(--border)",
        ...s.display, fontSize: "0.8rem", fontWeight: 500, color: "var(--bone-2)",
        textDecoration: "none", transition: "all 0.15s",
      }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.color = "var(--jade)";
          (e.currentTarget as HTMLElement).style.borderColor = "var(--jade-line,rgba(0,212,170,0.2))";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.color = "var(--bone-2)";
          (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
        }}
      >
        View All Markets →
      </Link>
    </div>
  );
}

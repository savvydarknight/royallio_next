"use client";

import { useState } from "react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SparklineSVG } from "@/components/ui/Sparkline";
import { SECTORS } from "@/lib/data";
import { useLiveData } from "@/lib/useLiveData";

const s = {
  mono:    { fontFamily: "var(--font-mono)" }    as React.CSSProperties,
  display: { fontFamily: "var(--font-clash)" }   as React.CSSProperties,
};

const TABS = [
  { id: "africa",  label: "🌍 Africa"   },
  { id: "global",  label: "🌐 Global"   },
  { id: "crypto",  label: "₿ Crypto"   },
  { id: "forex",   label: "💱 Forex"    },
  { id: "sectors", label: "📊 Sectors"  },
];

const HEATMAP = [
  { n:"AAPL",  v:"$182",  p:"+3.2%", h:3  },
  { n:"MSFT",  v:"$380",  p:"+2.1%", h:2  },
  { n:"NVDA",  v:"$834",  p:"+4.8%", h:3  },
  { n:"SCOM",  v:"KES27", p:"+4.7%", h:3  },
  { n:"MTN",   v:"R128",  p:"+1.7%", h:2  },
  { n:"NPN",   v:"R3142", p:"+2.1%", h:2  },
  { n:"META",  v:"$478",  p:"+1.8%", h:2  },
  { n:"AMZN",  v:"$178",  p:"-0.3%", h:0  },
];

export default function MarketsPage() {
  const live = useLiveData();
  const [tab, setTab] = useState("africa");
  { n:"JNJ",   v:"$152",  p:"-0.8%", h:-1 },
  { n:"SAP",   v:"€187",  p:"+1.0%", h:1  },
  { n:"XOM",   v:"$115",  p:"-0.5%", h:-1 },
  { n:"UNI",   v:"$9.8",  p:"+3.4%", h:2  },
  { n:"EABL",  v:"KES168",p:"+1.8%", h:2  },
];

const heatColor = (h: number) => {
  if (h >= 3)  return "rgba(0,212,170,0.38)";
  if (h >= 2)  return "rgba(0,212,170,0.2)";
  if (h >= 1)  return "rgba(0,212,170,0.08)";
  if (h === 0) return "rgba(255,255,255,0.03)";
  if (h >= -1) return "rgba(255,71,87,0.08)";
  if (h >= -2) return "rgba(255,71,87,0.2)";
  return "rgba(255,71,87,0.38)";
};

  // ── TOP MOVERS TAB ────────────────────────────────────────────────────────────
function TopMoversTab() {
  return (
    <div>
      <h2 style={{ ...s.display, fontSize: "1.4rem", fontWeight: 700, letterSpacing: "-0.02em", margin: "48px 0 20px" }}>Top Movers — Africa Today</h2>
      <div className="movers-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
        {live.stocks.map((stock, i) => (
          <Reveal key={stock.sym} delay={i * 50}>
            <div style={{ background: "var(--ink-2)", border: "1px solid var(--border)", borderRadius: 14, padding: 18, transition: "border-color 0.2s, transform 0.22s", display: "flex", flexDirection: "column", minHeight: 0, overflow: "hidden" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,170,0.25)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.transform = "none"; }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
                  <span style={{ fontSize: "1.15rem", flexShrink: 0 }}>{stock.flag}</span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ ...s.display, fontSize: "0.88rem", fontWeight: 700, letterSpacing: "-0.02em", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{stock.sym}</div>
                    <div style={{ fontSize: "0.7rem", color: "var(--bone-3)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{stock.name}</div>
                  </div>
                </div>
                <span style={{ ...s.mono, fontSize: "0.68rem", fontWeight: 600, padding: "2px 7px", borderRadius: 2, background: stock.up ? "rgba(0,212,170,0.1)" : "rgba(255,71,87,0.1)", color: stock.up ? "var(--jade)" : "var(--crimson,#FF4757)", border: `1px solid ${stock.up ? "rgba(0,212,170,0.2)" : "rgba(255,71,87,0.2)"}`, flexShrink: 0 }}>
                  {stock.pct}
                </span>
              </div>
              <div style={{ ...s.mono, fontSize: "1rem", fontWeight: 600, marginBottom: 6 }}>{stock.price}</div>
              <div style={{ display: "flex", gap: 8, fontSize: "0.7rem", color: "var(--bone-3)", marginBottom: 10, overflow: "hidden" }}>
                <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{stock.exch}</span><span>·</span><span style={{ whiteSpace: "nowrap" }}>Vol {stock.vol}</span><span>·</span><span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{stock.sector}</span>
              </div>
              <div style={{ width: "100%", overflow: "hidden" }}>
                <SparklineSVG up={stock.up} width={160} height={36} />
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

// ── CRYPTO TAB ────────────────────────────────────────────────────────────────
function CryptoTab() {
  return (
    <div>
      {/* Hero cards */}
      <div className="crypto-hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 20 }}>
        {live.crypto.slice(0, 2).map(c => (
          <div key={c.sym} style={{ background: "var(--ink-2)", border: "1px solid var(--border)", borderRadius: 18, padding: 26, display: "flex", flexDirection: "column", minHeight: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16, minWidth: 0 }}>
              <span style={{ fontSize: "2.2rem", lineHeight: 1, flexShrink: 0 }}>{c.icon}</span>
              <div style={{ minWidth: 0 }}>
                <div style={{ ...s.display, fontSize: "1.1rem", fontWeight: 700, letterSpacing: "-0.02em", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.name}</div>
                <div style={{ ...s.mono, fontSize: "0.72rem", color: "var(--bone-3)" }}>{c.sym}/USD</div>
              </div>
              {c.dom && <span style={{ marginLeft: "auto", ...s.mono, fontSize: "0.68rem", fontWeight: 500, padding: "3px 9px", borderRadius: 2, background: "rgba(0,212,170,0.07)", color: "var(--jade)", border: "1px solid rgba(0,212,170,0.15)", flexShrink: 0 }}>Dom. {c.dom}</span>}
            </div>
            <div style={{ ...s.display, fontSize: "2.2rem", fontWeight: 700, letterSpacing: "-0.04em", marginBottom: 6 }}>{c.price}</div>
            <div style={{ ...s.mono, fontSize: "0.86rem", fontWeight: 600, marginBottom: 16, color: c.up ? "var(--jade)" : "var(--crimson,#FF4757)" }}>{c.up ? "▲" : "▼"} {c.pct} (24h)</div>
            <div style={{ display: "flex", gap: 28, marginBottom: 18 }}>
              {[["Mkt Cap", c.cap], ["24h Vol", c.vol24]].map(([l, v]) => (
                <div key={l}>
                  <div style={{ ...s.mono, fontSize: "0.62rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--bone-3)" }}>{l}</div>
                  <div style={{ ...s.mono, fontSize: "0.86rem", fontWeight: 600, marginTop: 4 }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ width: "100%", overflow: "hidden" }}>
              <SparklineSVG up={c.up} width={280} height={56} />
            </div>
          </div>
        ))}
      </div>

      {/* Grid */}
      <div className="crypto-small-grid" style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 10 }}>
        {live.crypto.slice(2).map(c => (
          <div key={c.sym} style={{ background: "var(--ink-2)", border: "1px solid var(--border)", borderRadius: 14, padding: 16, transition: "border-color 0.2s, transform 0.22s", display: "flex", flexDirection: "column", minHeight: 0 }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,170,0.25)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.transform = "none"; }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10, minWidth: 0 }}>
              <span style={{ fontSize: "1.35rem", flexShrink: 0 }}>{c.icon}</span>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: "0.84rem", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.name}</div>
                <div style={{ ...s.mono, fontSize: "0.67rem", color: "var(--bone-3)" }}>{c.sym}</div>
              </div>
              <span style={{ marginLeft: "auto", ...s.mono, fontSize: "0.67rem", fontWeight: 600, padding: "2px 6px", borderRadius: 2, background: c.up ? "rgba(0,212,170,0.1)" : "rgba(255,71,87,0.1)", color: c.up ? "var(--jade)" : "var(--crimson,#FF4757)", border: `1px solid ${c.up ? "rgba(0,212,170,0.2)" : "rgba(255,71,87,0.2)"}`, flexShrink: 0 }}>{c.pct}</span>
            </div>
            <div style={{ ...s.mono, fontSize: "1rem", fontWeight: 600, marginBottom: 4 }}>{c.price}</div>
            <div style={{ fontSize: "0.7rem", color: "var(--bone-3)", marginBottom: 10 }}>Cap: {c.cap}</div>
            <div style={{ width: "100%", overflow: "hidden" }}>
              <SparklineSVG up={c.up} width={140} height={34} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── TABLE ─────────────────────────────────────────────────────────────────────
function DataTable({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div style={{ background: "var(--ink-2)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
      <div style={{ overflowX: "auto" }}>
        <table aria-label={label} style={{ width: "100%", borderCollapse: "collapse" }}>
          {children}
        </table>
      </div>
    </div>
  );
}

function TH({ children }: { children: React.ReactNode }) {
  return (
    <th style={{ ...s.mono, fontSize: "0.62rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--bone-3)", padding: "11px 18px", textAlign: "left", borderBottom: "1px solid var(--border)", background: "var(--ink-3)", whiteSpace: "nowrap" }}>
      {children}
    </th>
  );
}
function TD({ children, mono, up, down, dim, center }: { children: React.ReactNode; mono?: boolean; up?: boolean; down?: boolean; dim?: boolean; center?: boolean }) {
  return (
    <td style={{
      padding: "12px 18px",
      borderBottom: "1px solid var(--border)",
      fontSize: mono ? undefined : "0.875rem",
      fontFamily: mono ? "var(--font-mono)" : undefined,
      fontSize2: mono ? "0.82rem" : undefined,
      color: up ? "var(--jade)" : down ? "var(--crimson,#FF4757)" : dim ? "var(--bone-3)" : undefined,
      textAlign: center ? "center" : undefined,
      whiteSpace: "nowrap",
    } as React.CSSProperties}>
      {children}
    </td>
  );
}

// ── AFRICA TAB ────────────────────────────────────────────────────────────────
function AfricaTab({ query }: { query: string }) {
  const filtered = live.africanMarkets.filter(m =>
    !query || [m.exch, m.name, m.city, m.country].some(f => f.toLowerCase().includes(query.toLowerCase()))
  );
  return (
    <div>
      <DataTable label="African market indices">
        <thead>
          <tr>
            <TH></TH><TH>Exchange</TH><TH>Index</TH>
            <TH>Value</TH><TH>Change</TH><TH>% Change</TH>
            <TH>Volume</TH><TH>Trend</TH><TH>Status</TH>
          </tr>
        </thead>
        <tbody>
          {filtered.map((m, i) => (
            <tr key={m.id} style={{ transition: "background 0.12s", cursor: "pointer" }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)"}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}>
              <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", fontSize: "1.1rem", textAlign: "center" }}>{m.flag}</td>
              <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)" }}>
                <div style={{ fontFamily: "var(--font-clash)", fontWeight: 600, fontSize: "0.84rem" }}>{m.exch}</div>
                <div style={{ ...s.mono, fontSize: "0.7rem", color: "var(--bone-3)" }}>{m.city}</div>
              </td>
              <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", fontSize: "0.82rem", color: "var(--bone-2)" }}>{m.name}</td>
              <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", ...s.mono, fontSize: "0.82rem" }}>{m.val.toLocaleString("en-US", { maximumFractionDigits: 2 })}</td>
              <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", ...s.mono, fontSize: "0.82rem", color: m.up ? "var(--jade)" : "var(--crimson,#FF4757)" }}>
                {m.up ? "+" : ""}{m.chg.toFixed(2)}
              </td>
              <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", ...s.mono, fontSize: "0.82rem", fontWeight: 600, color: m.up ? "var(--jade)" : "var(--crimson,#FF4757)" }}>
                {m.up ? "▲" : "▼"} {Math.abs(m.pct).toFixed(2)}%
              </td>
              <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", ...s.mono, fontSize: "0.82rem", color: "var(--bone-3)" }}>{m.vol}</td>
              <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)" }}><SparklineSVG up={m.up} width={64} height={28} /></td>
              <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)" }}>
                <span style={{ ...s.mono, fontSize: "0.58rem", fontWeight: 600, padding: "2px 7px", borderRadius: 2, background: m.status === "OPEN" ? "rgba(0,212,170,0.1)" : "var(--ink-5)", color: m.status === "OPEN" ? "var(--jade)" : "var(--bone-3)", border: `1px solid ${m.status === "OPEN" ? "rgba(0,212,170,0.2)" : "var(--border)"}` }}>
                  {m.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </DataTable>

      {/* Top movers */}
      <h2 style={{ ...s.display, fontSize: "1.4rem", fontWeight: 700, letterSpacing: "-0.02em", margin: "48px 0 20px" }}>Top Movers — Africa Today</h2>
      <div className="movers-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
        {live.stocks.map((stock, i) => (
          <Reveal key={stock.sym} delay={i * 50}>
            <div style={{ background: "var(--ink-2)", border: "1px solid var(--border)", borderRadius: 14, padding: 18, transition: "border-color 0.2s, transform 0.22s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,170,0.25)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.transform = "none"; }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: "1.15rem" }}>{stock.flag}</span>
                  <div>
                    <div style={{ ...s.display, fontSize: "0.88rem", fontWeight: 700, letterSpacing: "-0.02em" }}>{stock.sym}</div>
                    <div style={{ fontSize: "0.7rem", color: "var(--bone-3)" }}>{stock.name}</div>
                  </div>
                </div>
                <span style={{ ...s.mono, fontSize: "0.68rem", fontWeight: 600, padding: "2px 7px", borderRadius: 2, background: stock.up ? "rgba(0,212,170,0.1)" : "rgba(255,71,87,0.1)", color: stock.up ? "var(--jade)" : "var(--crimson,#FF4757)", border: `1px solid ${stock.up ? "rgba(0,212,170,0.2)" : "rgba(255,71,87,0.2)"}` }}>
                  {stock.pct}
                </span>
              </div>
              <div style={{ ...s.mono, fontSize: "1rem", fontWeight: 600, marginBottom: 6 }}>{stock.price}</div>
              <div style={{ display: "flex", gap: 8, fontSize: "0.7rem", color: "var(--bone-3)", marginBottom: 10 }}>
                <span>{stock.exch}</span><span>·</span><span>Vol {stock.vol}</span><span>·</span><span>{stock.sector}</span>
              </div>
              <SparklineSVG up={stock.up} width={160} height={36} />
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

// ── GLOBAL TAB ────────────────────────────────────────────────────────────────
function GlobalTab() {
  return (
    <DataTable label="Global market indices">
      <thead>
        <tr><TH></TH><TH>Index</TH><TH>Country</TH><TH>Value</TH><TH>Change</TH><TH>%</TH><TH>Volume</TH><TH>Trend</TH><TH>Status</TH></tr>
      </thead>
      <tbody>
        {live.indices.map(m => (
          <tr key={m.id} style={{ cursor: "pointer", transition: "background 0.12s" }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)"}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}>
            <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", fontSize: "1.1rem", textAlign: "center" }}>{m.flag}</td>
            <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", ...s.display, fontWeight: 600, fontSize: "0.84rem" }}>{m.name}</td>
            <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", fontSize: "0.82rem", color: "var(--bone-2)" }}>{m.country}</td>
            <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", ...s.mono, fontSize: "0.82rem" }}>{m.val.toLocaleString("en-US", { maximumFractionDigits: 2 })}</td>
            <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", ...s.mono, fontSize: "0.82rem", color: m.up ? "var(--jade)" : "var(--crimson,#FF4757)" }}>{m.up ? "+" : ""}{m.chg.toFixed(2)}</td>
            <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", ...s.mono, fontSize: "0.82rem", fontWeight: 600, color: m.up ? "var(--jade)" : "var(--crimson,#FF4757)" }}>{m.up ? "▲" : "▼"} {Math.abs(m.pct).toFixed(2)}%</td>
            <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", ...s.mono, fontSize: "0.82rem", color: "var(--bone-3)" }}>{m.vol}</td>
            <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)" }}><SparklineSVG up={m.up} width={64} height={28} /></td>
            <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)" }}>
              <span style={{ ...s.mono, fontSize: "0.58rem", fontWeight: 600, padding: "2px 7px", borderRadius: 2, background: m.status === "OPEN" ? "rgba(0,212,170,0.1)" : "var(--ink-5)", color: m.status === "OPEN" ? "var(--jade)" : "var(--bone-3)", border: `1px solid ${m.status === "OPEN" ? "rgba(0,212,170,0.2)" : "var(--border)"}` }}>{m.status}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </DataTable>
  );
}

// ── CRYPTO TAB ────────────────────────────────────────────────────────────────
function CryptoTab() {
  return (
    <div>
      {/* Hero cards */}
      <div className="crypto-hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 20 }}>
        {live.crypto.slice(0, 2).map(c => (
          <div key={c.sym} style={{ background: "var(--ink-2)", border: "1px solid var(--border)", borderRadius: 18, padding: 26 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
              <span style={{ fontSize: "2.2rem", lineHeight: 1 }}>{c.icon}</span>
              <div>
                <div style={{ ...s.display, fontSize: "1.1rem", fontWeight: 700, letterSpacing: "-0.02em" }}>{c.name}</div>
                <div style={{ ...s.mono, fontSize: "0.72rem", color: "var(--bone-3)" }}>{c.sym}/USD</div>
              </div>
              {c.dom && <span style={{ marginLeft: "auto", ...s.mono, fontSize: "0.68rem", fontWeight: 500, padding: "3px 9px", borderRadius: 2, background: "rgba(0,212,170,0.07)", color: "var(--jade)", border: "1px solid rgba(0,212,170,0.15)" }}>Dom. {c.dom}</span>}
            </div>
            <div style={{ ...s.display, fontSize: "2.2rem", fontWeight: 700, letterSpacing: "-0.04em", marginBottom: 6 }}>{c.price}</div>
            <div style={{ ...s.mono, fontSize: "0.86rem", fontWeight: 600, marginBottom: 16, color: c.up ? "var(--jade)" : "var(--crimson,#FF4757)" }}>{c.up ? "▲" : "▼"} {c.pct} (24h)</div>
            <div style={{ display: "flex", gap: 28, marginBottom: 18 }}>
              {[["Mkt Cap", c.cap], ["24h Vol", c.vol24]].map(([l, v]) => (
                <div key={l}>
                  <div style={{ ...s.mono, fontSize: "0.62rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--bone-3)" }}>{l}</div>
                  <div style={{ ...s.mono, fontSize: "0.86rem", fontWeight: 600, marginTop: 4 }}>{v}</div>
                </div>
              ))}
            </div>
            <SparklineSVG up={c.up} width={280} height={56} />
          </div>
        ))}
      </div>

      {/* Grid */}
      <div className="crypto-small-grid" style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 10 }}>
        {live.crypto.slice(2).map(c => (
          <div key={c.sym} style={{ background: "var(--ink-2)", border: "1px solid var(--border)", borderRadius: 14, padding: 16, transition: "border-color 0.2s, transform 0.22s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,170,0.25)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.transform = "none"; }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <span style={{ fontSize: "1.35rem" }}>{c.icon}</span>
              <div>
                <div style={{ fontSize: "0.84rem", fontWeight: 600 }}>{c.name}</div>
                <div style={{ ...s.mono, fontSize: "0.67rem", color: "var(--bone-3)" }}>{c.sym}</div>
              </div>
              <span style={{ marginLeft: "auto", ...s.mono, fontSize: "0.67rem", fontWeight: 600, padding: "2px 6px", borderRadius: 2, background: c.up ? "rgba(0,212,170,0.1)" : "rgba(255,71,87,0.1)", color: c.up ? "var(--jade)" : "var(--crimson,#FF4757)", border: `1px solid ${c.up ? "rgba(0,212,170,0.2)" : "rgba(255,71,87,0.2)"}` }}>{c.pct}</span>
            </div>
            <div style={{ ...s.mono, fontSize: "1rem", fontWeight: 600, marginBottom: 4 }}>{c.price}</div>
            <div style={{ fontSize: "0.7rem", color: "var(--bone-3)", marginBottom: 10 }}>Cap: {c.cap}</div>
            <SparklineSVG up={c.up} width={140} height={34} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ── FOREX TAB ─────────────────────────────────────────────────────────────────
function ForexTab() {
  const [cat, setCat] = useState("all");
  const CATS = [["all","All"],["major","Majors"],["african","African FX"],["commodity","Commodities"]];
  const filtered = cat === "all" ? live.forex : live.forex.filter(p => p.cat === cat);
  const catColors: Record<string,string> = { major: "#4FC3F7", african: "#00D4AA", commodity: "#FFB347" };

  return (
    <div>
      <div style={{ display: "flex", gap: 6, marginBottom: 18, flexWrap: "wrap" }}>
        {CATS.map(([id, label]) => (
          <button key={id} onClick={() => setCat(id)} style={{
            padding: "7px 18px", borderRadius: 100,
            ...s.mono, fontSize: "0.8rem", fontWeight: 500, cursor: "pointer",
            background: cat === id ? "rgba(0,212,170,0.1)" : "var(--ink-2)",
            border: cat === id ? "1px solid rgba(0,212,170,0.25)" : "1px solid var(--border)",
            color: cat === id ? "var(--jade)" : "var(--bone-2)",
            transition: "all 0.15s",
          }}>
            {label}
          </button>
        ))}
      </div>
      <DataTable label="Forex pairs">
        <thead>
          <tr><TH>Pair</TH><TH>Description</TH><TH>Bid</TH><TH>Ask</TH><TH>Spread</TH><TH>Change</TH><TH>% Change</TH><TH>Category</TH></tr>
        </thead>
        <tbody>
          {filtered.map(p => (
            <tr key={p.pair} style={{ cursor: "pointer", transition: "background 0.12s" }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)"}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}>
              <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", ...s.mono, fontWeight: 700, fontSize: "0.84rem" }}>{p.pair}</td>
              <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", fontSize: "0.82rem", color: "var(--bone-2)" }}>{p.desc}</td>
              <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", ...s.mono, fontSize: "0.82rem" }}>{p.bid}</td>
              <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", ...s.mono, fontSize: "0.82rem" }}>{p.ask}</td>
              <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", ...s.mono, fontSize: "0.82rem", color: "var(--bone-3)" }}>{p.spread}</td>
              <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", ...s.mono, fontSize: "0.82rem", color: p.up ? "var(--jade)" : "var(--crimson,#FF4757)" }}>{p.chg}</td>
              <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", ...s.mono, fontSize: "0.82rem", fontWeight: 600, color: p.up ? "var(--jade)" : "var(--crimson,#FF4757)" }}>{p.up ? "▲" : "▼"} {p.pct.replace(/[+-]/,"")}</td>
              <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)" }}>
                <span style={{ ...s.mono, fontSize: "0.65rem", fontWeight: 500, padding: "2px 8px", borderRadius: 2, background: `${catColors[p.cat] || "#00D4AA"}14`, color: catColors[p.cat] || "var(--jade)", border: `1px solid ${catColors[p.cat] || "#00D4AA"}30` }}>{p.cat}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </DataTable>
    </div>
  );
}

// ── SECTORS TAB ───────────────────────────────────────────────────────────────
function SectorsTab() {
  return (
    <div>
      <div className="sectors-grid" style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 10, marginBottom: 56 }}>
        {SECTORS.map((sec, i) => (
          <Reveal key={sec.name} delay={i * 40}>
            <div style={{ background: "var(--ink-2)", border: "1px solid var(--border)", borderRadius: 14, padding: "18px 16px", textAlign: "center", transition: "border-color 0.2s, transform 0.22s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,170,0.25)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.transform = "none"; }}>
              <div style={{ fontSize: "1.7rem", marginBottom: 9 }}>{sec.icon}</div>
              <div style={{ fontWeight: 600, fontSize: "0.84rem", marginBottom: 7 }}>{sec.name}</div>
              <div style={{ ...s.mono, fontSize: "0.84rem", fontWeight: 700, marginBottom: 10, color: sec.pct >= 0 ? "var(--jade)" : "var(--crimson,#FF4757)" }}>
                {sec.pct >= 0 ? "▲" : "▼"} {Math.abs(sec.pct).toFixed(2)}%
              </div>
              <div style={{ fontSize: "0.7rem", color: "var(--bone-3)", marginBottom: 10 }}>{sec.count} securities</div>
              <div style={{ height: 3, background: "var(--ink-5)", borderRadius: 2, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${Math.min(Math.abs(sec.pct) * 18, 100)}%`, background: sec.pct >= 0 ? "var(--jade)" : "var(--crimson,#FF4757)", borderRadius: 2 }} />
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <h2 style={{ ...s.display, fontSize: "1.4rem", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 8 }}>Market Heatmap</h2>
      <p style={{ ...s.mono, fontSize: "0.72rem", color: "var(--bone-3)", marginBottom: 20 }}>Cell color reflects daily % change · Size proportional to market cap</p>
      <div className="heatmap-grid" style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 3, borderRadius: 14, overflow: "hidden" }}>
        {HEATMAP.map((c, i) => (
          <div key={i} title={`${c.n}: ${c.v} (${c.p})`} style={{
            padding: 14, minHeight: 80,
            display: "flex", flexDirection: "column", justifyContent: "center",
            background: heatColor(c.h), cursor: "pointer",
            transition: "opacity 0.15s",
          }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.opacity = "0.8"}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.opacity = "1"}>
            <div style={{ ...s.mono, fontSize: "0.74rem", fontWeight: 700, marginBottom: 3 }}>{c.n}</div>
            <div style={{ ...s.mono, fontSize: "0.65rem", color: "rgba(255,255,255,0.5)" }}>{c.v}</div>
            <div style={{ ...s.mono, fontSize: "0.78rem", fontWeight: 700, marginTop: 4, color: c.h >= 0 ? "var(--jade)" : "var(--crimson,#FF4757)" }}>{c.p}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 16, flexWrap: "wrap" }}>
        {[[3,"> +3%"],[2,"+2–3%"],[1,"0–+2%"],[-1,"0–-2%"],[-2,"< -2%"]].map(([h,l]) => (
          <div key={l} style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <div style={{ width: 20, height: 20, borderRadius: 3, background: heatColor(h as number) }} />
            <span style={{ ...s.mono, fontSize: "0.72rem", color: "var(--bone-2)" }}>{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── PAGE ──────────────────────────────────────────────────────────────────────
export default function MarketsPage() {
  const [activeTab, setActiveTab] = useState("africa");
  const [query, setQuery] = useState("");

  return (
    <>
      {/* Hero */}
      <section style={{ paddingTop: "calc(32px + 68px + 72px)", paddingBottom: 52, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <div style={{ position: "absolute", top: -120, left: -100, width: 600, height: 500, borderRadius: "50%", background: "radial-gradient(ellipse,rgba(0,212,170,0.06),transparent 70%)" }} />
          <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(0,212,170,0.035) 1px,transparent 1px),linear-gradient(90deg,rgba(0,212,170,0.035) 1px,transparent 1px)", backgroundSize: "52px 52px", maskImage: "radial-gradient(ellipse 90% 80% at 50% 0%,black,transparent)", WebkitMaskImage: "radial-gradient(ellipse 90% 80% at 50% 0%,black,transparent)" }} />
        </div>
        <div className="mobile-px" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px", position: "relative", zIndex: 1 }}>
          <Reveal><div className="eyebrow" style={{ marginBottom: 16 }}>Markets</div></Reveal>
          <Reveal delay={80}>
            <h1 style={{ ...s.display, fontSize: "clamp(2.4rem,5vw,4.8rem)", fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1.04, marginBottom: 18 }}>
              Every market.<br />
              <span style={{ background: "linear-gradient(120deg,#00FFCC,#00D4AA,#4FC3F7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>One platform.</span>
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p style={{ fontSize: "1.05rem", color: "var(--bone-2)", lineHeight: 1.75, maxWidth: 520, marginBottom: 36 }}>
              Real-time data from African, European, Asian, and American exchanges. Stocks, ETFs, crypto, forex, and commodities worldwide.
            </p>
          </Reveal>

          {/* Stats */}
          <Reveal delay={180}>
            <div className="markets-stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, maxWidth: 640, marginBottom: 36 }}>
              {[["30+","Exchanges"],["14K+","Securities"],["0.3s","Latency"],["24/7","Coverage"]].map(([n,l]) => (
                <div key={l} style={{ background: "var(--ink-2)", border: "1px solid var(--border)", borderRadius: 12, padding: "22px 16px", textAlign: "center" }}>
                  <div style={{ ...s.display, fontSize: "1.9rem", fontWeight: 700, letterSpacing: "-0.04em", background: "linear-gradient(120deg,#00FFCC,#00D4AA,#4FC3F7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", lineHeight: 1, marginBottom: 5 }}>{n}</div>
                  <div style={{ ...s.mono, fontSize: "0.6rem", fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--bone-3)" }}>{l}</div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Tabs + search */}
          <Reveal delay={220}>
            <div className="markets-tabs-row" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
              <div className="markets-tab-bar" style={{ display: "flex", gap: 3, background: "var(--ink-2)", border: "1px solid var(--border)", borderRadius: 12, padding: 4, overflowX: "auto", scrollbarWidth: "none" }}>
                {TABS.map(tab => (
                  <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
                    padding: "9px 22px", borderRadius: 9, border: "none", cursor: "pointer",
                    ...s.display, fontSize: "0.84rem", fontWeight: activeTab === tab.id ? 700 : 500,
                    background: activeTab === tab.id ? "var(--jade)" : "transparent",
                    color: activeTab === tab.id ? "#03100A" : "var(--bone-2)",
                    transition: "all 0.18s", whiteSpace: "nowrap",
                  }}>
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeTab === "africa" && (
                <div style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--ink-2)", border: "1px solid var(--border)", borderRadius: 8, padding: "8px 14px" }}>
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none" style={{ color: "var(--bone-3)", flexShrink: 0 }}>
                    <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.5" /><path d="M9.5 9.5L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  <input value={query} onChange={e => setQuery(e.target.value)} type="text" placeholder="Filter markets…" style={{ background: "none", border: "none", outline: "none", color: "var(--bone)", fontSize: "0.84rem", width: 170, fontFamily: "var(--font-cabinet)" }} aria-label="Search markets" />
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Tab content */}
      <div className="mobile-px" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px 96px" }}>
        {activeTab === "africa"  && <AfricaTab query={query} />}
        {activeTab === "global"  && <GlobalTab />}
        {activeTab === "crypto"  && <CryptoTab />}
        {activeTab === "forex"   && <ForexTab />}
        {activeTab === "sectors" && <SectorsTab />}
      </div>
    </>
  );
}

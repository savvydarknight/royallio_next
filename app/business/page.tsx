"use client";

import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { COMPANIES } from "@/lib/data";
import { useLiveData } from "@/lib/useLiveData";

const s = {
  mono:    { fontFamily: "var(--font-mono)" }    as React.CSSProperties,
  display: { fontFamily: "var(--font-clash)" }   as React.CSSProperties,
};

const SIG_COLORS: Record<string, { bg: string; color: string; border: string }> = {
  BUY:  { bg: "rgba(0,212,170,0.1)",  color: "var(--jade)", border: "rgba(0,212,170,0.2)"  },
  SELL: { bg: "rgba(255,71,87,0.1)",  color: "#FF4757",     border: "rgba(255,71,87,0.2)"  },
  HOLD: { bg: "rgba(255,179,71,0.1)", color: "#FFB347",     border: "rgba(255,179,71,0.2)" },
};

const INDICATORS = [
  { region: "Pan-Africa",      label: "Africa GDP Growth (2025F)", val: "+4.2%",  trend: "up"      },
  { region: "East Africa",     label: "Kenya Inflation (Apr 25)",  val: "4.8%",   trend: "neutral" },
  { region: "Southern Africa", label: "SA Repo Rate",              val: "8.25%",  trend: "neutral" },
  { region: "West Africa",     label: "Nigeria MPR",               val: "24.75%", trend: "down"    },
  { region: "North Africa",    label: "Egypt CPI (Apr 25)",        val: "31.8%",  trend: "down"    },
  { region: "Pan-Africa",      label: "Africa FDI Inflows (Q1 25)",val: "+18.4%", trend: "up"      },
];

const EARNINGS = [
  { co: "Safaricom",  date: "May 14, 2025", est: "+8.2%",  cons: "BUY",  watchers: 42,  up: true  },
  { co: "KCB Group",  date: "May 16, 2025", est: "+12.4%", cons: "BUY",  watchers: 28,  up: true  },
  { co: "MTN Group",  date: "May 20, 2025", est: "+5.1%",  cons: "BUY",  watchers: 64,  up: true  },
  { co: "Naspers",    date: "May 22, 2025", est: "-2.3%",  cons: "HOLD", watchers: 91,  up: false },
  { co: "GTCO",       date: "May 28, 2025", est: "+3.8%",  cons: "HOLD", watchers: 37,  up: true  },
  { co: "CIB Egypt",  date: "Jun 3, 2025",  est: "+9.6%",  cons: "BUY",  watchers: 22,  up: true  },
];

const MA_DEALS = [
  { flag: "🇨🇩", cos: "KCB Group → TMB Congo",             val: "$60M",    type: "Acquisition", status: "completed" },
  { flag: "🇳🇬", cos: "Access Bank → Std. Chartered Africa",val: "TBC",     type: "Merger",      status: "pending"   },
  { flag: "🇸🇳", cos: "Wave Mobile Money → BRVM Listing",   val: "$250M",   type: "IPO",         status: "filed"     },
  { flag: "🇰🇪", cos: "Equity Group → Capital Raise",       val: "KES 10B", type: "Rights Issue", status: "live"     },
  { flag: "🇿🇦", cos: "Anglo American → Platinum Division", val: "$3.8B",   type: "Divestiture", status: "confirmed" },
];

const MA_STATUS_STYLES: Record<string, { bg: string; color: string }> = {
  completed: { bg: "rgba(0,212,170,0.1)",  color: "var(--jade)" },
  pending:   { bg: "rgba(255,179,71,0.1)", color: "#FFB347"     },
  filed:     { bg: "rgba(79,195,247,0.1)", color: "#4FC3F7"     },
  live:      { bg: "rgba(255,71,87,0.1)",  color: "#FF4757"     },
  confirmed: { bg: "rgba(167,139,250,0.1)",color: "#A78BFA"     },
};

const ECONOMY = [
  { flag: "🇳🇬", country: "Nigeria",      gdp: "$477B", growth: "+3.2%", pc: "$2,180", up: true  },
  { flag: "🇿🇦", country: "South Africa", gdp: "$399B", growth: "+1.1%", pc: "$6,690", up: true  },
  { flag: "🇪🇬", country: "Egypt",        gdp: "$396B", growth: "+3.8%", pc: "$3,510", up: true  },
  { flag: "🇪🇹", country: "Ethiopia",     gdp: "$164B", growth: "+7.2%", pc: "$1,340", up: true  },
  { flag: "🇰🇪", country: "Kenya",        gdp: "$118B", growth: "+5.1%", pc: "$2,200", up: true  },
  { flag: "🇹🇿", country: "Tanzania",     gdp: "$85B",  growth: "+5.2%", pc: "$1,290", up: true  },
  { flag: "🇲🇦", country: "Morocco",      gdp: "$142B", growth: "+3.4%", pc: "$3,810", up: true  },
  { flag: "🇬🇭", country: "Ghana",        gdp: "$76B",  growth: "+2.9%", pc: "$2,280", up: true  },
];

const SECTOR_FILTERS = ["All Sectors","Banking","Telecoms","Technology","Mining","Consumer","Agriculture"];

export default function BusinessPage() {
  const [sectorFilter, setSectorFilter] = useState("All Sectors");

  const filteredCompanies = sectorFilter === "All Sectors"
    ? COMPANIES
    : COMPANIES.filter(c => c.sector === sectorFilter);

  return (
    <>
      {/* Hero */}
      <section style={{ paddingTop: "calc(32px + 68px + 72px)", paddingBottom: 52, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <div style={{ position: "absolute", top: -120, right: -80, width: 600, height: 500, borderRadius: "50%", background: "radial-gradient(ellipse,rgba(0,212,170,0.06),transparent 70%)" }} />
          <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(0,212,170,0.035) 1px,transparent 1px),linear-gradient(90deg,rgba(0,212,170,0.035) 1px,transparent 1px)", backgroundSize: "52px 52px", maskImage: "radial-gradient(ellipse 90% 80% at 50% 0%,black,transparent)", WebkitMaskImage: "radial-gradient(ellipse 90% 80% at 50% 0%,black,transparent)" }} />
        </div>
        <div className="mobile-px" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px", position: "relative", zIndex: 1 }}>
          <Reveal><div className="eyebrow" style={{ marginBottom: 16 }}>Business</div></Reveal>
          <Reveal delay={80}>
            <h1 style={{ ...s.display, fontSize: "clamp(2.4rem,5vw,4.8rem)", fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1.04, marginBottom: 18 }}>
              African business intelligence,<br />
              <span style={{ background: "linear-gradient(120deg,#00FFCC,#00D4AA,#4FC3F7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>at institutional depth</span>
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p style={{ fontSize: "1.05rem", color: "var(--bone-2)", lineHeight: 1.75, maxWidth: 540 }}>
              Company profiles, earnings calendars, economic indicators, M&A intelligence, and corporate governance data across every listed African company.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="mobile-px" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px 96px" }}>

        {/* ── MACRO INDICATORS ─────────────────────────────────── */}
        <section style={{ paddingBottom: 72 }}>
          <Reveal style={{ marginBottom: 28 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Macro</div>
            <h2 style={{ ...s.display, fontSize: "clamp(1.5rem,2.5vw,2rem)", fontWeight: 700, letterSpacing: "-0.03em" }}>Key Economic Indicators</h2>
          </Reveal>
          <div className="macro-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
            {INDICATORS.map((ind, i) => (
              <Reveal key={ind.label} delay={i * 50}>
                <div style={{
                  background: "var(--ink-2)", borderRadius: 14, padding: 22,
                  borderTop: `2px solid ${ind.trend === "up" ? "var(--jade)" : ind.trend === "down" ? "#FF4757" : "var(--border)"}`,
                  border: "1px solid var(--border)",
                  position: "relative",
                  transition: "border-color 0.2s, transform 0.22s",
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,170,0.2)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "none"; (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; }}>
                  <div style={{ ...s.mono, fontSize: "0.62rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--bone-3)", marginBottom: 10 }}>{ind.region}</div>
                  <div style={{ ...s.display, fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.04em", color: "var(--jade)", marginBottom: 6 }}>{ind.val}</div>
                  <div style={{ fontSize: "0.84rem", color: "var(--bone-2)" }}>{ind.label}</div>
                  <div style={{ position: "absolute", top: 22, right: 22, fontSize: "0.9rem", color: ind.trend === "up" ? "var(--jade)" : ind.trend === "down" ? "#FF4757" : "var(--bone-3)" }}>
                    {ind.trend === "up" ? "▲" : ind.trend === "down" ? "▼" : "—"}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── COMPANY PROFILES ─────────────────────────────────── */}
        <section style={{ paddingBottom: 72 }}>
          <Reveal style={{ marginBottom: 20 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Companies</div>
            <h2 style={{ ...s.display, fontSize: "clamp(1.5rem,2.5vw,2rem)", fontWeight: 700, letterSpacing: "-0.03em", marginBottom: 20 }}>Top African Listed Companies</h2>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {SECTOR_FILTERS.map(f => (
                <button key={f} onClick={() => setSectorFilter(f)} style={{
                  padding: "6px 14px", borderRadius: 100, cursor: "pointer",
                  ...s.mono, fontSize: "0.76rem", fontWeight: 500,
                  background: sectorFilter === f ? "rgba(0,212,170,0.1)" : "var(--ink-2)",
                  border: `1px solid ${sectorFilter === f ? "rgba(0,212,170,0.25)" : "var(--border)"}`,
                  color: sectorFilter === f ? "var(--jade)" : "var(--bone-2)",
                  transition: "all 0.15s",
                }}>{f}</button>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <div style={{ background: "var(--ink-2)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }} aria-label="African listed companies">
                  <thead>
                    <tr>
                      {["","Company","Ticker","Sector","Mkt Cap","Revenue","P/E","Div","AI Rating"].map(h => (
                        <th key={h} style={{ ...s.mono, fontSize: "0.62rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--bone-3)", padding: "11px 18px", textAlign: "left", borderBottom: "1px solid var(--border)", background: "var(--ink-3)", whiteSpace: "nowrap" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCompanies.map(co => {
                      const c = SIG_COLORS[co.rating];
                      const barColor = co.score >= 75 ? "var(--jade)" : co.score >= 55 ? "#FFB347" : "#FF4757";
                      return (
                        <tr key={co.sym} style={{ cursor: "pointer", transition: "background 0.12s" }}
                          onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)"}
                          onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}>
                          <td style={{ padding: "13px 18px", borderBottom: "1px solid var(--border)", fontSize: "1.05rem", textAlign: "center" }}>{co.flag}</td>
                          <td style={{ padding: "13px 18px", borderBottom: "1px solid var(--border)", fontWeight: 600, fontSize: "0.86rem" }}>{co.name}</td>
                          <td style={{ padding: "13px 18px", borderBottom: "1px solid var(--border)", ...s.mono, fontSize: "0.78rem", color: "var(--bone-3)" }}>{co.sym}</td>
                          <td style={{ padding: "13px 18px", borderBottom: "1px solid var(--border)" }}>
                            <span style={{ ...s.mono, fontSize: "0.65rem", fontWeight: 500, padding: "2px 8px", borderRadius: 2, background: "rgba(0,212,170,0.08)", color: "var(--jade)", border: "1px solid rgba(0,212,170,0.15)" }}>{co.sector}</span>
                          </td>
                          <td style={{ padding: "13px 18px", borderBottom: "1px solid var(--border)", ...s.mono, fontSize: "0.82rem" }}>{co.cap}</td>
                          <td style={{ padding: "13px 18px", borderBottom: "1px solid var(--border)", ...s.mono, fontSize: "0.82rem" }}>{co.rev}</td>
                          <td style={{ padding: "13px 18px", borderBottom: "1px solid var(--border)", ...s.mono, fontSize: "0.82rem" }}>{co.pe}x</td>
                          <td style={{ padding: "13px 18px", borderBottom: "1px solid var(--border)", ...s.mono, fontSize: "0.82rem" }}>{co.div}</td>
                          <td style={{ padding: "13px 18px", borderBottom: "1px solid var(--border)" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                              <span style={{ ...s.mono, fontSize: "0.62rem", fontWeight: 600, padding: "2px 7px", borderRadius: 2, background: c.bg, color: c.color, border: `1px solid ${c.border}` }}>{co.rating}</span>
                              <div style={{ width: 48, height: 3, background: "var(--ink-5)", borderRadius: 2, overflow: "hidden" }}>
                                <div style={{ height: "100%", width: `${co.score}%`, background: barColor, borderRadius: 2 }} />
                              </div>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── EARNINGS + M&A ────────────────────────────────────── */}
        <section style={{ paddingBottom: 72 }}>
          <div className="earnings-ma-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56 }}>
            {/* Earnings */}
            <Reveal>
              <div className="eyebrow" style={{ marginBottom: 12 }}>Earnings Calendar</div>
              <h2 style={{ ...s.display, fontSize: "clamp(1.4rem,2vw,1.8rem)", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 24 }}>Upcoming Reports</h2>
              {EARNINGS.map(e => (
                <div key={e.co} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 0", borderBottom: "1px solid var(--border)", flexWrap: "wrap" }}>
                  <div style={{ ...s.mono, fontSize: "0.76rem", color: "var(--bone-3)", minWidth: 100 }}>{e.date}</div>
                  <div style={{ fontSize: "0.88rem", fontWeight: 600, flex: 1 }}>{e.co}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ fontSize: "0.68rem", color: "var(--bone-3)" }}>EPS Est.</span>
                    <span style={{ ...s.mono, fontSize: "0.82rem", fontWeight: 700, color: e.up ? "var(--jade)" : "#FF4757" }}>{e.est}</span>
                  </div>
                  <span style={{ ...s.mono, fontSize: "0.62rem", fontWeight: 600, padding: "2px 7px", borderRadius: 2, background: SIG_COLORS[e.cons].bg, color: SIG_COLORS[e.cons].color, border: `1px solid ${SIG_COLORS[e.cons].border}` }}>{e.cons}</span>
                  <span style={{ fontSize: "0.72rem", color: "var(--bone-3)" }}>{e.watchers} watching</span>
                </div>
              ))}
            </Reveal>

            {/* M&A */}
            <Reveal delay={100}>
              <div className="eyebrow" style={{ marginBottom: 12 }}>M&A Intelligence</div>
              <h2 style={{ ...s.display, fontSize: "clamp(1.4rem,2vw,1.8rem)", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 24 }}>Recent Deals</h2>
              {MA_DEALS.map(deal => {
                const st = MA_STATUS_STYLES[deal.status];
                return (
                  <div key={deal.cos} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 0", borderBottom: "1px solid var(--border)" }}>
                    <span style={{ fontSize: "1.1rem", flexShrink: 0 }}>{deal.flag}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "0.84rem", fontWeight: 600, marginBottom: 4 }}>{deal.cos}</div>
                      <div style={{ display: "flex", gap: 10 }}>
                        <span style={{ fontSize: "0.7rem", color: "#4FC3F7" }}>{deal.type}</span>
                        <span style={{ ...s.mono, fontSize: "0.7rem", color: "var(--jade)", fontWeight: 600 }}>{deal.val}</span>
                      </div>
                    </div>
                    <span style={{ ...s.mono, fontSize: "0.64rem", fontWeight: 600, padding: "3px 9px", borderRadius: 3, background: st.bg, color: st.color, whiteSpace: "nowrap" }}>
                      {deal.status.charAt(0).toUpperCase() + deal.status.slice(1)}
                    </span>
                  </div>
                );
              })}
            </Reveal>
          </div>
        </section>

        {/* ── ECONOMY ──────────────────────────────────────────── */}
        <section style={{ paddingBottom: 48 }}>
          <Reveal style={{ marginBottom: 32 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Economy</div>
            <h2 style={{ ...s.display, fontSize: "clamp(1.8rem,3.5vw,3rem)", fontWeight: 700, letterSpacing: "-0.03em" }}>
              African economies by{" "}
              <span style={{ background: "linear-gradient(120deg,#00FFCC,#00D4AA,#4FC3F7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>GDP & growth</span>
            </h2>
          </Reveal>
          <div className="economy-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
            {ECONOMY.map((e, i) => (
              <Reveal key={e.country} delay={i * 50}>
                <div style={{
                  background: "var(--ink-2)", border: "1px solid var(--border)", borderRadius: 14, padding: 20,
                  transition: "border-color 0.2s, transform 0.22s",
                }}
                  onMouseEnter={el => { (el.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,170,0.25)"; (el.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
                  onMouseLeave={el => { (el.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (el.currentTarget as HTMLElement).style.transform = "none"; }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                    <span style={{ fontSize: "1.4rem" }}>{e.flag}</span>
                    <span style={{ ...s.mono, fontSize: "0.82rem", fontWeight: 700, color: e.up ? "var(--jade)" : "#FF4757" }}>{e.growth}</span>
                  </div>
                  <div style={{ fontWeight: 600, fontSize: "0.88rem", marginBottom: 6 }}>{e.country}</div>
                  <div style={{ ...s.display, fontSize: "1.3rem", fontWeight: 700, letterSpacing: "-0.03em", marginBottom: 4 }}>{e.gdp}</div>
                  <div style={{ fontSize: "0.72rem", color: "var(--bone-3)" }}>GDP/capita: {e.pc}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

      </div>
    </>
  );
}

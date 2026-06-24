"use client";

import { useState } from "react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { Flag } from "@/components/ui/Flag";
import { SparklineSVG } from "@/components/ui/Sparkline";
import { RadarIcon, BrainIcon, ChartIcon, BoltIcon, WarningIcon, CheckIcon } from "@/components/ui/Icons";
import { AI_SIGNALS } from "@/lib/data";
import { useLiveData } from "@/lib/useLiveData";

const s = {
  mono:    { fontFamily: "var(--font-mono)" }    as React.CSSProperties,
  display: { fontFamily: "var(--font-clash)" }   as React.CSSProperties,
};

const SIG_COLORS: Record<string, { bg: string; color: string; border: string; bar: string }> = {
  BUY:   { bg: "rgba(0,212,170,0.1)",  color: "var(--jade)",          border: "rgba(0,212,170,0.2)",  bar: "var(--jade)"        },
  SELL:  { bg: "rgba(255,71,87,0.1)",  color: "#FF4757",              border: "rgba(255,71,87,0.2)",  bar: "#FF4757"            },
  HOLD:  { bg: "rgba(255,179,71,0.1)", color: "#FFB347",              border: "rgba(255,179,71,0.2)", bar: "#FFB347"            },
  WATCH: { bg: "rgba(79,195,247,0.1)", color: "#4FC3F7",              border: "rgba(79,195,247,0.2)", bar: "#4FC3F7"            },
};

// ── SECTION HEAD ─────────────────────────────────────────────────────────────
function SectionHead({ eyebrow, title, sub, center }: { eyebrow: string; title: React.ReactNode; sub?: string; center?: boolean }) {
  return (
    <Reveal style={{ marginBottom: 56, textAlign: center ? "center" : undefined }}>
      <div className="eyebrow" style={{ justifyContent: center ? "center" : undefined, marginBottom: 16 }}>{eyebrow}</div>
      <h2 style={{ ...s.display, fontSize: "clamp(1.8rem,3.5vw,3rem)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.08, marginBottom: sub ? 16 : 0 }}>{title}</h2>
      {sub && <p style={{ fontSize: "1.05rem", color: "var(--bone-2)", lineHeight: 1.75, maxWidth: 520, margin: center ? "0 auto" : undefined }}>{sub}</p>}
    </Reveal>
  );
}

// ── AI SIGNAL ENGINE ─────────────────────────────────────────────────────────
function AISignalEngine() {
  return (
    <section id="signals" style={{ padding: "96px 0" }}>
      <div className="mobile-px" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>
        <div className="ai-signals-grid" style={{ display: "grid", gridTemplateColumns: "1fr 460px", gap: 72, alignItems: "start" }}>
          {/* Left */}
          <div>
            <Reveal>
              <div className="eyebrow" style={{ marginBottom: 16 }}>AI Signal Engine</div>
              <h2 style={{ ...s.display, fontSize: "clamp(1.8rem,3.5vw,3rem)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.08, marginBottom: 16 }}>
                Real-time signals.<br />
                <span style={{ background: "linear-gradient(120deg,#00FFCC,#00D4AA,#4FC3F7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Full reasoning.</span>
              </h2>
              <p style={{ fontSize: "1.05rem", color: "var(--bone-2)", lineHeight: 1.75, marginBottom: 36 }}>
                Every signal comes with a confidence score, supporting evidence, risk factors, and historical accuracy data. We never give you a signal without showing you why.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { icon: RadarIcon, title: "Multi-source ingestion",  desc: "News, filings, social media, order flow, macro data" },
                  { icon: BrainIcon, title: "Ensemble ML models",      desc: "LSTM, transformer, and statistical models in concert" },
                  { icon: ChartIcon, title: "Backtested accuracy",     desc: "68.4% average signal accuracy over 3-year validation" },
                  { icon: BoltIcon, title: "Sub-second updates",      desc: "Signals refresh continuously as new data arrives" },
                ].map(f => (
                  <div key={f.title} style={{ display: "flex", alignItems: "flex-start", gap: 14, padding: 16, background: "var(--ink-2)", border: "1px solid var(--border)", borderRadius: 10 }}>
                    <f.icon size={18} style={{ color: "var(--jade)", flexShrink: 0, marginTop: 1 }} />
                    <div>
                      <div style={{ fontSize: "0.88rem", fontWeight: 600, marginBottom: 4 }}>{f.title}</div>
                      <div style={{ fontSize: "0.8rem", color: "var(--bone-2)" }}>{f.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right — live signals panel */}
          <Reveal delay={150}>
            <div style={{ background: "var(--ink-2)", border: "1px solid var(--border)", borderRadius: 20, padding: 22, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg,transparent,var(--jade),transparent)" }} />
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                <span style={{ ...s.mono, fontSize: "0.63rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--bone-3)" }}>Live AI Signals</span>
                <div style={{ display: "flex", alignItems: "center", gap: 6, ...s.mono, fontSize: "0.63rem", fontWeight: 600, color: "var(--jade)" }}>
                  <span className="pulse-dot" />LIVE
                </div>
              </div>
              {AI_SIGNALS.map(sig => {
                const c = SIG_COLORS[sig.signal];
                return (
                  <div key={sig.sym} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
                    <div style={{ width: 56, flexShrink: 0 }}>
                      <div style={{ ...s.display, fontSize: "0.88rem", fontWeight: 700 }}>{sig.sym}</div>
                      <div style={{ ...s.mono, fontSize: "0.67rem", color: "var(--bone-3)", marginTop: 2 }}>{sig.exch}</div>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "0.73rem", color: "var(--bone-2)", marginBottom: 5 }}>{sig.reason}</div>
                      <div style={{ height: 3, background: "var(--ink-5)", borderRadius: 2, overflow: "hidden", marginBottom: 4 }}>
                        <div style={{ height: "100%", width: `${sig.conf}%`, background: c.bar, borderRadius: 2 }} />
                      </div>
                      <div style={{ ...s.mono, fontSize: "0.67rem", color: "var(--bone-3)" }}>{sig.conf}% confidence</div>
                    </div>
                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      <span style={{ ...s.mono, fontSize: "0.62rem", fontWeight: 600, padding: "2px 7px", borderRadius: 2, background: c.bg, color: c.color, border: `1px solid ${c.border}`, display: "block", marginBottom: 6 }}>{sig.signal}</span>
                      <div style={{ ...s.mono, fontSize: "0.72rem", fontWeight: 600, color: sig.up ? "var(--jade)" : "#FF4757" }}>{sig.pct}</div>
                    </div>
                  </div>
                );
              })}
              <div style={{ display: "flex", alignItems: "center", gap: 8, paddingTop: 12, ...s.mono, fontSize: "0.66rem", color: "var(--bone-3)" }}>
                Updated 12s ago <span className="pulse-dot" style={{ marginLeft: 6 }} />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ── SCREENER ──────────────────────────────────────────────────────────────────
function Screener() {
  const live = useLiveData();
  const [ran, setRan] = useState(false);
  const [running, setRunning] = useState(false);

  const handleRun = () => {
    setRunning(true);
    setTimeout(() => { setRunning(false); setRan(true); setTimeout(() => setRan(false), 3000); }, 900);
  };

  const SIG_MAP: Record<string, string> = { SCOM:"BUY", KCB:"BUY", MTN:"BUY", NPN:"HOLD", COMI:"HOLD", AGL:"SELL", GTCO:"WATCH", EABL:"BUY" };

  return (
    <section id="screener" style={{ padding: "96px 0", background: "var(--ink-2)" }}>
      <div className="mobile-px" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>
        <SectionHead center eyebrow="Stock Screener" title={<>Find your next investment<br /><span style={{ background: "linear-gradient(120deg,#00FFCC,#00D4AA,#4FC3F7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>in 14,000+ securities</span></>} />
        <Reveal>
          <div style={{ background: "var(--ink-3)", border: "1px solid var(--border)", borderRadius: 18, overflow: "hidden" }}>
            {/* Filters */}
            <div className="screener-filters" style={{ padding: "22px 26px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "flex-end", gap: 14, flexWrap: "wrap" }}>
              {[
                { label: "Exchange", opts: ["All Africa","NSE","JSE","EGX","NGX","GSE"] },
                { label: "Sector",   opts: ["All Sectors","Banking","Telecoms","Technology","Mining"] },
                { label: "Mkt Cap",  opts: ["Any","< 10B","10B–100B","> 100B"] },
                { label: "P/E",      opts: ["Any","< 10","10–20","> 20"] },
                { label: "Dividend", opts: ["Any","> 2%","> 4%","> 6%"] },
              ].map(f => (
                <div key={f.label} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <label style={{ ...s.mono, fontSize: "0.62rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--bone-3)" }}>{f.label}</label>
                  <select style={{ background: "var(--ink-4)", border: "1px solid var(--border)", borderRadius: 8, padding: "8px 14px", color: "var(--bone)", fontSize: "0.84rem", outline: "none", fontFamily: "var(--font-cabinet)" }} aria-label={f.label}>
                    {f.opts.map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
              ))}
              <button onClick={handleRun} style={{
                padding: "10px 22px", borderRadius: 8, border: "none", cursor: "pointer",
                background: "var(--jade)", color: "#03100A",
                ...s.display, fontSize: "0.88rem", fontWeight: 700,
                transition: "all 0.2s",
              }}>
                {running ? "Scanning…" : ran ? <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><CheckIcon size={14} /> 847 results</span> : "Run Screener"}
              </button>
            </div>
            {/* Table */}
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }} aria-label="Screener results">
                <thead>
                  <tr>
                    {["","Symbol","Name","Price","Change","Mkt Cap","Sector","Signal","Trend"].map(h => (
                      <th key={h} style={{ ...s.mono, fontSize: "0.62rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--bone-3)", padding: "11px 18px", textAlign: "left", borderBottom: "1px solid var(--border)", background: "var(--ink-4)", whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {live.stocks.map(stock => {
                    const sig = SIG_MAP[stock.sym] || "HOLD";
                    const c = SIG_COLORS[sig];
                    return (
                      <tr key={stock.sym} style={{ cursor: "pointer", transition: "background 0.12s" }}
                        onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)"}
                        onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}>
                        <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", textAlign: "center" }}><Flag code={stock.flag} /></td>
                        <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", ...s.mono, fontWeight: 700, fontSize: "0.84rem" }}>{stock.sym}</td>
                        <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", fontWeight: 600, fontSize: "0.84rem" }}>{stock.name}</td>
                        <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", ...s.mono, fontSize: "0.82rem" }}>{stock.price}</td>
                        <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", ...s.mono, fontSize: "0.82rem", fontWeight: 600, color: stock.up ? "var(--jade)" : "#FF4757" }}>{stock.chg}</td>
                        <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)", ...s.mono, fontSize: "0.82rem", color: "var(--bone-3)" }}>{stock.cap}</td>
                        <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)" }}>
                          <span style={{ ...s.mono, fontSize: "0.65rem", fontWeight: 500, padding: "2px 8px", borderRadius: 2, background: "rgba(0,212,170,0.08)", color: "var(--jade)", border: "1px solid rgba(0,212,170,0.15)" }}>{stock.sector}</span>
                        </td>
                        <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)" }}>
                          <span style={{ ...s.mono, fontSize: "0.62rem", fontWeight: 600, padding: "2px 7px", borderRadius: 2, background: c.bg, color: c.color, border: `1px solid ${c.border}` }}>{sig}</span>
                        </td>
                        <td style={{ padding: "12px 18px", borderBottom: "1px solid var(--border)" }}><SparklineSVG up={stock.up} width={64} height={28} /></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ── PORTFOLIO ─────────────────────────────────────────────────────────────────
function Portfolio() {
  const [period, setPeriod] = useState("1M");
  const PERIODS = ["1D","1W","1M","3M","1Y","ALL"];

  return (
    <section id="portfolio" style={{ padding: "96px 0" }}>
      <div className="mobile-px" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>
        <SectionHead center eyebrow="Portfolio Analytics" title={<>Your portfolio,<br /><span style={{ background: "linear-gradient(120deg,#00FFCC,#00D4AA,#4FC3F7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>intelligently managed</span></>} />

        <Reveal>
          <div className="portfolio-grid" style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 20 }}>
            {/* Main card */}
            <div style={{ background: "var(--ink-2)", border: "1px solid var(--border)", borderRadius: 20, padding: 28, overflow: "hidden" }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24, flexWrap: "wrap", gap: 14 }}>
                <div>
                  <div style={{ ...s.mono, fontSize: "0.63rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--bone-3)", marginBottom: 6 }}>Total Portfolio Value</div>
                  <div style={{ ...s.display, fontSize: "2.2rem", fontWeight: 700, letterSpacing: "-0.04em" }}>$284,740</div>
                  <div style={{ ...s.mono, fontSize: "0.86rem", fontWeight: 600, color: "var(--jade)", marginTop: 4 }}>▲ +$3,842 (+1.37%) today</div>
                </div>
                <div style={{ display: "flex", gap: 3 }}>
                  {PERIODS.map(p => (
                    <button key={p} onClick={() => setPeriod(p)} style={{
                      padding: "5px 11px", borderRadius: 7, border: "1px solid",
                      ...s.mono, fontSize: "0.72rem", fontWeight: 500, cursor: "pointer",
                      background: period === p ? "rgba(0,212,170,0.1)" : "transparent",
                      borderColor: period === p ? "rgba(0,212,170,0.25)" : "var(--border)",
                      color: period === p ? "var(--jade)" : "var(--bone-3)",
                      transition: "all 0.15s",
                    }}>
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chart */}
              <svg viewBox="0 0 600 110" fill="none" style={{ width: "100%", height: 110, marginBottom: 24 }} aria-label="Portfolio chart">
                <defs>
                  <linearGradient id="pgrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00D4AA" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#00D4AA" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 85C50 83 80 72 120 66C160 60 180 68 220 55C260 42 280 50 320 40C360 30 380 36 420 24C460 12 500 18 540 8C560 4 580 6 600 3L600 110L0 110Z" fill="url(#pgrad)" />
                <path d="M0 85C50 83 80 72 120 66C160 60 180 68 220 55C260 42 280 50 320 40C360 30 380 36 420 24C460 12 500 18 540 8C560 4 580 6 600 3" stroke="#00D4AA" strokeWidth="2" fill="none" />
                <circle cx="600" cy="3" r="4" fill="#00D4AA" />
              </svg>

              {/* Holdings */}
              <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: 10, borderBottom: "1px solid var(--border)", marginBottom: 14 }}>
                <span style={{ ...s.mono, fontSize: "0.7rem", color: "var(--bone-3)" }}>Holdings</span>
                <span style={{ ...s.mono, fontSize: "0.7rem", color: "var(--bone-3)" }}>8 positions</span>
              </div>
              {[
                { sym:"SCOM", name:"Safaricom",  alloc:22, val:"$62,800", pct:"+4.7%", up:true  },
                { sym:"NPN",  name:"Naspers",    alloc:18, val:"$51,240", pct:"-0.6%", up:false },
                { sym:"BTC",  name:"Bitcoin",    alloc:15, val:"$42,710", pct:"+1.9%", up:true  },
                { sym:"MTN",  name:"MTN Group",  alloc:12, val:"$34,170", pct:"+1.7%", up:true  },
                { sym:"COMI", name:"CIB Egypt",  alloc:10, val:"$28,470", pct:"+1.3%", up:true  },
              ].map(h => (
                <div key={h.sym} style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 0", borderBottom: "1px solid var(--border)" }}>
                  <div style={{ ...s.mono, fontSize: "0.8rem", fontWeight: 700, width: 44 }}>{h.sym}</div>
                  <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ flex: 1, height: 3, background: "var(--ink-5)", borderRadius: 2, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${h.alloc}%`, background: "var(--jade)", borderRadius: 2 }} />
                    </div>
                    <span style={{ ...s.mono, fontSize: "0.7rem", color: "var(--bone-3)", width: 28, textAlign: "right" }}>{h.alloc}%</span>
                  </div>
                  <div style={{ ...s.mono, fontSize: "0.8rem", fontWeight: 500, width: 64, textAlign: "right" }}>{h.val}</div>
                  <div style={{ ...s.mono, fontSize: "0.76rem", fontWeight: 600, width: 50, textAlign: "right", color: h.up ? "var(--jade)" : "#FF4757" }}>{h.pct}</div>
                </div>
              ))}
            </div>

            {/* Risk panel */}
            <div style={{ background: "var(--ink-2)", border: "1px solid var(--border)", borderRadius: 20, padding: 24 }}>
              <div style={{ ...s.display, fontSize: "0.88rem", fontWeight: 700, marginBottom: 16 }}>Risk Metrics</div>
              {[
                { label:"Overall Risk Score",  val:"32/100",  grade:"LOW",    color:"var(--jade)" },
                { label:"Sharpe Ratio",         val:"1.84",    grade:"GOOD",   color:"var(--jade)" },
                { label:"Max Drawdown (12M)",   val:"-14.2%",  grade:"MEDIUM", color:"#FFB347"     },
                { label:"Beta vs NSE",           val:"0.72",    grade:"LOW",    color:"var(--jade)" },
                { label:"Volatility (30D)",      val:"12.4%",   grade:"MEDIUM", color:"#FFB347"     },
                { label:"Corr. to S&P",         val:"0.34",    grade:"LOW",    color:"var(--jade)" },
              ].map(r => (
                <div key={r.label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--border)", gap: 10 }}>
                  <div style={{ fontSize: "0.8rem", color: "var(--bone-2)" }}>{r.label}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ ...s.mono, fontSize: "0.82rem", fontWeight: 700 }}>{r.val}</div>
                    <span style={{ ...s.mono, fontSize: "0.6rem", fontWeight: 700, padding: "2px 7px", borderRadius: 2, color: r.color, border: `1px solid ${r.color}`, background: `${r.color}15` }}>{r.grade}</span>
                  </div>
                </div>
              ))}
              <div style={{ display: "flex", gap: 10, marginTop: 14, padding: 12, background: "rgba(255,179,71,0.06)", border: "1px solid rgba(255,179,71,0.15)", borderRadius: 8 }}>
                <WarningIcon size={16} style={{ color: "#FFB347", flexShrink: 0, marginTop: 1 }} />
                <div>
                  <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "#FFB347", marginBottom: 3 }}>Concentration Warning</div>
                  <div style={{ fontSize: "0.74rem", color: "var(--bone-2)" }}>Africa exposure at 68% — above recommended 60% for your risk profile.</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ── RESEARCH ──────────────────────────────────────────────────────────────────
function Research() {
  const REPORTS = [
    { type:"MARKET REPORT", title:"African Equity Outlook Q2 2025",                       tag:"Equities",  pg:"42 pages", pro:true,  desc:"Comprehensive analysis of equity performance across all major African exchanges, sector breakdowns, flow analysis, and AI-generated forward views." },
    { type:"DEEP DIVE",     title:"The Nairobi Tech Boom: Inside East Africa's Silicon Savannah", tag:"Technology",pg:"28 pages", pro:false, desc:"How Kenya's technology ecosystem is reshaping NSE-listed telecoms and fintech companies, with revenue growth and valuation data." },
    { type:"STRATEGY",      title:"Pan-African Portfolio Construction: A Framework for 2025",  tag:"Strategy",  pg:"36 pages", pro:true,  desc:"Optimal allocation strategies balancing currency risk, liquidity, and growth exposure with quantitative and qualitative inputs." },
    { type:"SECTOR BRIEF",  title:"African Banking: Credit Cycle & Rate Environment",          tag:"Banking",   pg:"18 pages", pro:false, desc:"How rising rates impact loan books, NIM trends, and capital ratios across JSE, NGX, and NSE-listed banks." },
    { type:"MACRO",         title:"AfCFTA Implementation: Which Markets Benefit Most?",        tag:"Macro",     pg:"54 pages", pro:true,  desc:"Quantifying the economic impact of AfCFTA on individual market economies and listed companies across borders." },
    { type:"COMPANY NOTE",  title:"Safaricom Deep Dive: M-Pesa's $300Bn Milestone",           tag:"NSE",       pg:"22 pages", pro:false, desc:"Full financial analysis of Safaricom's M-Pesa platform including subscriber models and our 12-month price target." },
  ];

  return (
    <section id="research" style={{ padding: "96px 0", background: "var(--ink-2)" }}>
      <div className="mobile-px" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>
        <SectionHead center eyebrow="Research Hub" title={<>Institutional-grade research,<br /><span style={{ background: "linear-gradient(120deg,#00FFCC,#00D4AA,#4FC3F7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>accessible to all</span></>} />
        <div className="research-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
          {REPORTS.map((r, i) => (
            <Reveal key={r.title} delay={i * 60}>
              <div style={{ background: "var(--ink-3)", border: "1px solid var(--border)", borderRadius: 16, padding: 24, display: "flex", flexDirection: "column", transition: "border-color 0.2s, transform 0.22s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,170,0.25)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.transform = "none"; }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                  <span style={{ ...s.mono, fontSize: "0.6rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--bone-3)" }}>{r.type}</span>
                  {r.pro && <span style={{ ...s.mono, fontSize: "0.58rem", fontWeight: 700, padding: "2px 7px", borderRadius: 2, background: "rgba(0,212,170,0.1)", color: "var(--jade)", border: "1px solid rgba(0,212,170,0.2)" }}>PRO</span>}
                </div>
                <h3 style={{ ...s.display, fontSize: "0.95rem", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.35, marginBottom: 10 }}>{r.title}</h3>
                <p style={{ fontSize: "0.82rem", color: "var(--bone-2)", lineHeight: 1.65, flex: 1, marginBottom: 18 }}>{r.desc}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 10, borderTop: "1px solid var(--border)", paddingTop: 14 }}>
                  <span style={{ ...s.mono, fontSize: "0.66rem", padding: "2px 8px", borderRadius: 2, background: "rgba(0,212,170,0.07)", color: "var(--jade)" }}>{r.tag}</span>
                  <span style={{ fontSize: "0.72rem", color: "var(--bone-3)", flex: 1 }}>{r.pg}</span>
                  <button style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--jade)", background: "none", border: "none", cursor: "pointer" }}>Read →</button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── PLANS ─────────────────────────────────────────────────────────────────────
function Plans() {
  const PLANS = [
    { tier:"Starter",      price:"Free",  per:"",     featured:false, cta:"Get Started",   desc:"For investors beginning their African market journey.", feats:["Delayed data (15 min)","5 African exchanges","Basic portfolio (5 positions)","Daily news briefing","Community access"] },
    { tier:"Professional", price:"$29",   per:"/mo",  featured:true,  cta:"Start Free Trial",badge:"Most Popular", desc:"For active traders and serious investors.", feats:["Real-time data — all 30+ exchanges","Full AI signal engine","Unlimited portfolio tracking","Advanced screener & alerts","Research hub (100+ reports)","Multi-language support","API access (1,000 calls/day)"] },
    { tier:"Institutional",price:"Custom",per:"",     featured:false, cta:"Contact Sales", desc:"For banks, asset managers, and hedge funds.", feats:["Everything in Professional","Dedicated WebSocket feed","Custom AI model training","Unlimited API access","White-label reports","Priority SLA","On-site training"] },
  ];

  return (
    <section id="plans" style={{ padding: "96px 0" }}>
      <div className="mobile-px" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>
        <SectionHead center eyebrow="Plans" title={<>Intelligence for every investor,<br /><span style={{ background: "linear-gradient(120deg,#00FFCC,#00D4AA,#4FC3F7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>at every level</span></>} />
        <Reveal>
          <div className="plans-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18, alignItems: "start" }}>
            {PLANS.map(plan => (
              <div key={plan.tier} style={{
                background: plan.featured ? "var(--ink-3)" : "var(--ink-2)",
                border: `1px solid ${plan.featured ? "rgba(0,212,170,0.25)" : "var(--border)"}`,
                borderRadius: 20, padding: 32, position: "relative",
                boxShadow: plan.featured ? "0 0 0 1px rgba(0,212,170,0.1), 0 24px 60px rgba(0,0,0,0.3)" : "none",
              }}>
                {(plan as any).badge && (
                  <div style={{ position: "absolute", top: -13, left: "50%", transform: "translateX(-50%)", background: "var(--jade)", color: "#03100A", ...s.mono, fontSize: "0.65rem", fontWeight: 700, padding: "4px 16px", borderRadius: 100, whiteSpace: "nowrap" }}>{(plan as any).badge}</div>
                )}
                <div style={{ ...s.mono, fontSize: "0.65rem", fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--bone-3)", marginBottom: 14 }}>{plan.tier}</div>
                <div style={{ marginBottom: 10 }}>
                  <span style={{ ...s.display, fontSize: "2.6rem", fontWeight: 700, letterSpacing: "-0.04em" }}>{plan.price}</span>
                  {plan.per && <span style={{ fontSize: "0.9rem", color: "var(--bone-3)" }}>{plan.per}</span>}
                </div>
                <p style={{ fontSize: "0.84rem", color: "var(--bone-2)", lineHeight: 1.65, marginBottom: 24 }}>{plan.desc}</p>
                <Link href="#" style={{
                  display: "flex", alignItems: "center", justifyContent: "center",
                  width: "100%", padding: "12px 0", borderRadius: 8,
                  background: plan.featured ? "var(--jade)" : "transparent",
                  border: plan.featured ? "none" : "1px solid var(--border-2)",
                  color: plan.featured ? "#03100A" : "var(--bone)",
                  ...s.display, fontSize: "0.88rem", fontWeight: 700,
                  textDecoration: "none", transition: "all 0.2s",
                }}>
                  {plan.cta}
                </Link>
                <div style={{ height: 1, background: "var(--border)", margin: "24px 0" }} />
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                  {plan.feats.map(f => (
                    <li key={f} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: "0.84rem", color: "var(--bone-2)" }}>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0, marginTop: 2 }}>
                        <circle cx="7" cy="7" r="6" fill={plan.featured ? "rgba(0,212,170,0.15)" : "rgba(0,212,170,0.08)"} />
                        <path d="M4 7l2 2 4-4" stroke="#00D4AA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ── PAGE ──────────────────────────────────────────────────────────────────────
export default function IntelligencePage() {
  return (
    <>
      {/* Hero */}
      <section style={{ paddingTop: "calc(32px + 68px + 72px)", paddingBottom: 52, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <div style={{ position: "absolute", top: -150, right: -100, width: 700, height: 600, borderRadius: "50%", background: "radial-gradient(ellipse,rgba(139,92,246,0.07),transparent 70%)" }} />
          <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(0,212,170,0.035) 1px,transparent 1px),linear-gradient(90deg,rgba(0,212,170,0.035) 1px,transparent 1px)", backgroundSize: "52px 52px", maskImage: "radial-gradient(ellipse 90% 80% at 50% 0%,black,transparent)", WebkitMaskImage: "radial-gradient(ellipse 90% 80% at 50% 0%,black,transparent)" }} />
        </div>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px", position: "relative", zIndex: 1 }}>
          <Reveal><div className="eyebrow" style={{ marginBottom: 16 }}>Intelligence</div></Reveal>
          <Reveal delay={80}>
            <h1 style={{ ...s.display, fontSize: "clamp(2.4rem,5vw,4.8rem)", fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1.04, marginBottom: 18 }}>
              AI-powered insights<br />
              <span style={{ background: "linear-gradient(120deg,#00FFCC,#00D4AA,#4FC3F7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>before the market moves</span>
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p style={{ fontSize: "1.05rem", color: "var(--bone-2)", lineHeight: 1.75, maxWidth: 560, marginBottom: 36 }}>
              Our proprietary AI engine processes millions of data points every second — price action, news flow, sentiment, earnings, macro signals — with full reasoning transparency.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <div className="intel-cta-row" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <Link href="#signals" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "14px 32px", borderRadius: 8, background: "var(--jade)", color: "#03100A", ...s.display, fontSize: "0.95rem", fontWeight: 700, textDecoration: "none", boxShadow: "0 4px 20px rgba(0,212,170,0.28)" }}>Start Free Trial</Link>
              <Link href="#signals" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "14px 32px", borderRadius: 8, background: "transparent", color: "var(--bone)", border: "1px solid var(--border-2)", ...s.display, fontSize: "0.95rem", fontWeight: 600, textDecoration: "none" }}>See AI Signals →</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <AISignalEngine />
      <Screener />
      <Portfolio />
      <Research />
      <Plans />
    </>
  );
}

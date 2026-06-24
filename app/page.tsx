"use client";

import Link from "next/link";
import { LivePanel } from "@/components/ui/LivePanel";
import { Reveal } from "@/components/ui/Reveal";
import { Flag } from "@/components/ui/Flag";
import { GlobeIcon, GlobeAfricaIcon, RobotIcon, BoltIcon, BriefcaseIcon, LockIcon, ChartIcon, StarIcon } from "@/components/ui/Icons";
import { SparklineSVG } from "@/components/ui/Sparkline";
import { AI_SIGNALS, NEWS_ITEMS } from "@/lib/data";
import { useLiveData } from "@/lib/useLiveData";

const s = {
  mono:    { fontFamily: "var(--font-mono)" }    as React.CSSProperties,
  display: { fontFamily: "var(--font-clash)" }   as React.CSSProperties,
  body:    { fontFamily: "var(--font-cabinet)" } as React.CSSProperties,
};

// ── HERO ──────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="hero-section" style={{ minHeight: "100svh", paddingTop: "calc(32px + 68px + 64px)", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      {/* Background */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(rgba(0,212,170,0.038) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,170,0.038) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage: "radial-gradient(ellipse 100% 80% at 50% 0%, black, transparent)",
          WebkitMaskImage: "radial-gradient(ellipse 100% 80% at 50% 0%, black, transparent)",
        }} />
        <div style={{ position: "absolute", top: -150, right: -100, width: 700, height: 600, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(0,212,170,0.07), transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: 0, left: -80, width: 500, height: 400, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(79,195,247,0.05), transparent 70%)" }} />
        {/* Africa constellation */}
        <svg style={{ position: "absolute", right: -60, top: "50%", transform: "translateY(-52%)", width: 560, height: 560, pointerEvents: "none" }} viewBox="0 0 560 560" fill="none" aria-hidden="true">
          <path d="M218 50L236 44L256 48L272 60L283 78L290 102L296 130L301 160L305 192L309 226L313 260L316 294L314 326L306 356L293 380L276 398L258 412L238 420L216 422L194 416L174 402L158 382L146 358L138 330L134 300L132 270L133 240L136 210L141 180L148 152L158 126L170 102L184 80L200 62Z" stroke="rgba(0,212,170,0.13)" strokeWidth="1.5" fill="rgba(0,212,170,0.022)" />
          <line x1="40" y1="280" x2="520" y2="280" stroke="rgba(0,212,170,0.05)" strokeWidth="1" />
          <line x1="280" y1="40" x2="280" y2="520" stroke="rgba(0,212,170,0.05)" strokeWidth="1" />
          <ellipse cx="280" cy="280" rx="235" ry="93" stroke="rgba(0,212,170,0.04)" strokeWidth="1" />
          <ellipse cx="280" cy="280" rx="235" ry="192" stroke="rgba(0,212,170,0.03)" strokeWidth="1" />
          {[
            { cx: 226, cy: 230, r: 6,   glow: 14, color: "#00D4AA" },
            { cx: 193, cy: 297, r: 4.5, glow: 10, color: "#FF4757" },
            { cx: 250, cy: 176, r: 4,   glow: 9,  color: "#4FC3F7" },
            { cx: 250, cy: 151, r: 5,   glow: 11, color: "#00D4AA" },
            { cx: 203, cy: 177, r: 3.5, glow: 8,  color: "#00D4AA" },
            { cx: 243, cy: 347, r: 5.5, glow: 12, color: "#00D4AA" },
          ].map((d, i) => (
            <g key={i}>
              <circle cx={d.cx} cy={d.cy} r={d.glow} fill={d.color} opacity="0.07" />
              <circle cx={d.cx} cy={d.cy} r={d.r}    fill={d.color} opacity="0.85" />
            </g>
          ))}
          <line x1="226" y1="230" x2="243" y2="347" stroke="rgba(0,212,170,0.1)" strokeWidth="1" strokeDasharray="4 6" />
          <line x1="226" y1="230" x2="193" y2="297" stroke="rgba(0,212,170,0.1)" strokeWidth="1" strokeDasharray="4 6" />
          <line x1="250" y1="151" x2="226" y2="230" stroke="rgba(0,212,170,0.1)" strokeWidth="1" strokeDasharray="4 6" />
        </svg>
      </div>

      <div className="mobile-px" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px", width: "100%", position: "relative", zIndex: 1 }}>
        <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 400px", gap: 52, alignItems: "center" }}>
          {/* Left */}
          <div style={{ paddingBottom: 48 }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "6px 14px 6px 8px",
              background: "rgba(0,212,170,0.07)", border: "1px solid rgba(0,212,170,0.18)",
              borderRadius: 100, ...s.mono,
              fontSize: "0.67rem", fontWeight: 500, letterSpacing: "0.08em",
              textTransform: "uppercase", color: "var(--jade)",
              marginBottom: 28,
              animation: "fadein 0.8s ease both",
            }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--jade)", display: "inline-block" }} />
              Africa&apos;s #1 Financial Intelligence Platform
            </div>

            <h1 style={{
              ...s.display,
              fontSize: "clamp(3.2rem, 7vw, 6.4rem)",
              fontWeight: 700, lineHeight: 0.96,
              letterSpacing: "-0.05em", marginBottom: 24,
              animation: "fadein 0.8s ease 0.08s both",
            }}>
              Where Africa<br />
              <em style={{
                fontStyle: "italic",
                background: "linear-gradient(120deg, #00D4AA 0%, #4FC3F7 50%, #FF4757 100%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              }}>
                Meets the Market
              </em>
            </h1>

            <p style={{
              fontSize: "clamp(1rem, 1.4vw, 1.12rem)", color: "var(--bone-2)",
              lineHeight: 1.75, maxWidth: 480, marginBottom: 36,
              animation: "fadein 0.8s ease 0.16s both",
            }}>
              Bloomberg-grade intelligence built for Africa and the world. Real-time data from 30+ exchanges, AI-powered signals, and deep local market integration — in your language.
            </p>

            <div className="hero-cta-row" style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", marginBottom: 36, animation: "fadein 0.8s ease 0.24s both" }}>
              <Link href="#" style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "14px 32px", borderRadius: 7,
                background: "var(--jade)", color: "#03100A",
                ...s.display, fontSize: "0.95rem", fontWeight: 700,
                textDecoration: "none", boxShadow: "0 4px 20px rgba(0,212,170,0.28)",
                transition: "all 0.2s",
              }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1l1.6 4.2L13 7l-4.4 1.8L7 13l-1.6-4.2L1 7l4.4-1.8z" fill="currentColor" /></svg>
                Start Free Trial
              </Link>
              <Link href="/markets" style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "14px 32px", borderRadius: 7,
                background: "transparent", color: "var(--bone)",
                border: "1px solid var(--border-2)",
                ...s.display, fontSize: "0.95rem", fontWeight: 600,
                textDecoration: "none", transition: "all 0.2s",
              }}>
                Explore Markets →
              </Link>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 12, animation: "fadein 0.8s ease 0.32s both" }}>
              <span style={{ fontSize: "0.78rem", color: "var(--bone-3)" }}>Live on</span>
              <div style={{ display: "flex" }}>
                {["KE","ZA","NG","EG","GH","GB","US","JP"].map((code, i) => (
                  <span key={i} style={{
                    width: 26, height: 26, borderRadius: "50%", overflow: "hidden",
                    background: "var(--ink-3)", border: "2px solid var(--ink)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    marginLeft: i === 0 ? 0 : -7, flexShrink: 0,
                  }}>
                    <Flag code={code} size={26} style={{ borderRadius: 0, fontSize: 8 }} />
                  </span>
                ))}
              </div>
              <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--jade)", marginLeft: 4 }}>+30 exchanges</span>
            </div>
          </div>

          {/* Right — Live Panel */}
          <div className="hero-live-panel" style={{ animation: "fadein 0.9s ease 0.38s both" }}>
            <LivePanel />
          </div>
        </div>
      </div>

      {/* Feature strip */}
      <div style={{ borderTop: "1px solid var(--border)", marginTop: 52, position: "relative", zIndex: 1 }}>
        <div className="mobile-px" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>
          <div style={{ display: "flex", overflowX: "auto", scrollbarWidth: "none" }}>
            {[
              { icon: GlobeAfricaIcon, text: "30+ African & Global Exchanges" },
              { icon: RobotIcon, text: "AI-Powered Trade Signals" },
              { icon: BoltIcon, text: "Sub-second Data Latency" },
              { icon: GlobeIcon, text: "EN · FR · SW · AR · PT · HA" },
              { icon: BriefcaseIcon, text: "Institutional-Grade Analytics" },
              { icon: LockIcon, text: "Swiss Data Security" },
            ].map((f, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 9,
                padding: "16px 28px", flexShrink: 0,
                borderRight: "1px solid var(--border)",
              }}>
                <f.icon size={16} style={{ color: "var(--jade)", flexShrink: 0 }} />
                <span style={{ fontSize: "0.8rem", fontWeight: 500, color: "var(--bone-2)", whiteSpace: "nowrap" }}>{f.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── STATS ─────────────────────────────────────────────────────────────────────
function Stats() {
  return (
    <div style={{ background: "var(--ink-2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <div className="mobile-px" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>
        <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)" }}>
          {[
            { n: "30+",  l: "Exchanges" },
            { n: "2.4M+",l: "Active Investors" },
            { n: "98.7%",l: "Uptime SLA" },
            { n: "45B+", l: "Data Points/Day" },
            { n: "6",    l: "Languages" },
          ].map((s, i) => (
            <Reveal key={s.l} delay={i * 70}>
              <div style={{
                textAlign: "center", padding: "36px 20px",
                borderRight: i < 4 ? "1px solid var(--border)" : "none",
                position: "relative",
              }}>
                <div style={{
                  fontFamily: "var(--font-clash)", fontSize: "2.6rem", fontWeight: 700,
                  letterSpacing: "-0.04em", lineHeight: 1,
                  background: "linear-gradient(120deg,#00FFCC,#00D4AA,#4FC3F7)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                  marginBottom: 6,
                }}>
                  {s.n}
                </div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--bone-3)" }}>
                  {s.l}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── AFRICAN MARKETS ───────────────────────────────────────────────────────────
function AfricanMarkets() {
  const live = useLiveData();
  return (
    <section style={{ padding: "96px 0" }}>
      <div className="mobile-px" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>
        <Reveal>
          <div style={{ marginBottom: 56 }}>
            <div className="eyebrow" style={{ marginBottom: 16 }}>African Markets</div>
            <h2 style={{ fontFamily: "var(--font-clash)", fontSize: "clamp(1.8rem,3.5vw,3rem)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.08, marginBottom: 16 }}>
              Every major African exchange,<br />
              <span style={{ background: "linear-gradient(120deg,#00FFCC,#00D4AA,#4FC3F7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>one platform</span>
            </h2>
            <p style={{ fontSize: "1.05rem", color: "var(--bone-2)", lineHeight: 1.75, maxWidth: 520 }}>
              From Nairobi to Lagos, Cairo to Johannesburg — track Africa&apos;s fastest-growing markets in real time.
            </p>
          </div>
        </Reveal>

        <div className="markets-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {live.africanMarkets.slice(0, 6).map((m, i) => (
            <Reveal key={m.id} delay={i * 70}>
              <Link href="/markets" style={{
                display: "block", textDecoration: "none",
                background: "var(--ink-2)", border: "1px solid var(--border)",
                borderRadius: 14, padding: 20,
                position: "relative", overflow: "hidden",
                transition: "border-color 0.2s, transform 0.25s, box-shadow 0.25s",
                color: "inherit",
              }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(0,212,170,0.3)";
                  el.style.transform = "translateY(-4px)";
                  el.style.boxShadow = "0 16px 48px rgba(0,0,0,0.4)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "var(--border)";
                  el.style.transform = "none";
                  el.style.boxShadow = "none";
                }}
              >
                {/* top accent */}
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0, height: 2,
                  background: m.up ? "var(--jade)" : "var(--crimson,#FF4757)",
                  transform: "scaleX(0)", transformOrigin: "left",
                  transition: "transform 0.3s",
                }} className="mc-bar" />

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                  <Flag code={m.flag} size={26} />
                  <span style={{
                    fontFamily: "var(--font-mono)", fontSize: "0.58rem", fontWeight: 600,
                    padding: "2px 7px", borderRadius: 2,
                    background: m.status === "OPEN" ? "rgba(0,212,170,0.1)" : "var(--ink-4)",
                    color: m.status === "OPEN" ? "var(--jade)" : "var(--bone-3)",
                    border: `1px solid ${m.status === "OPEN" ? "rgba(0,212,170,0.2)" : "var(--border)"}`,
                  }}>
                    {m.status}
                  </span>
                </div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--bone-3)", marginBottom: 3 }}>
                  {m.exch} · {m.city}
                </div>
                <div style={{ fontSize: "0.78rem", fontWeight: 500, color: "var(--bone-2)", marginBottom: 14 }}>{m.name}</div>
                <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontFamily: "var(--font-clash)", fontSize: "1.25rem", fontWeight: 700, letterSpacing: "-0.03em" }}>
                      {m.val.toLocaleString("en-US", { maximumFractionDigits: 2 })}
                    </div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.76rem", fontWeight: 600, marginTop: 3, color: m.up ? "var(--jade)" : "var(--crimson,#FF4757)" }}>
                      {m.up ? "▲" : "▼"} {Math.abs(m.pct).toFixed(2)}%
                    </div>
                  </div>
                  <SparklineSVG up={m.up} width={72} height={34} />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal style={{ textAlign: "center", marginTop: 36 }}>
          <Link href="/markets" style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "14px 32px", borderRadius: 7,
            background: "transparent", color: "var(--bone)",
            border: "1px solid var(--border-2)",
            fontFamily: "var(--font-clash)", fontSize: "0.95rem", fontWeight: 600,
            textDecoration: "none", transition: "all 0.2s",
          }}>
            View All African Markets →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

// ── FEATURES ──────────────────────────────────────────────────────────────────
const FEATURES = [
  { icon: RobotIcon, color: "rgba(0,212,170,0.08)",  border: "rgba(0,212,170,0.15)",  title: "AI Signal Engine",       desc: "Real-time buy/sell/hold signals with confidence scores and full reasoning chains. Trained on African and global market data.", href: "/intelligence"           },
  { icon: ChartIcon, color: "rgba(79,195,247,0.08)",  border: "rgba(79,195,247,0.15)", title: "Deep Market Analytics",  desc: "Full order book depth, volume analysis, institutional flow tracking, technical indicators across all 30+ exchanges.",   href: "/intelligence#research"  },
  { icon: GlobeIcon, color: "rgba(255,179,71,0.08)",  border: "rgba(255,179,71,0.15)", title: "Multi-Language Platform",desc: "Available in English, French, Swahili, Arabic, Portuguese, and Hausa. Financial news translated into your language.",    href: "#"                       },
  { icon: BriefcaseIcon, color: "rgba(0,212,170,0.08)",   border: "rgba(0,212,170,0.15)",  title: "Portfolio Intelligence", desc: "Track performance, manage risk, benchmark against African and global indices — all in one unified dashboard.",          href: "/intelligence#portfolio" },
  { icon: BoltIcon, color: "rgba(255,71,87,0.08)",   border: "rgba(255,71,87,0.15)",  title: "Real-Time Everything",   desc: "Sub-second data via WebSocket. Level 2 quotes, tick-by-tick pricing, streaming news from 400+ global sources.",        href: "#"                       },
  { icon: LockIcon, color: "rgba(79,195,247,0.08)",  border: "rgba(79,195,247,0.15)", title: "Enterprise Security",    desc: "Swiss data sovereignty. SOC 2 Type II certified. End-to-end encryption and MFA for institutional clients.",           href: "#"                       },
];

function Features() {
  return (
    <section style={{ padding: "96px 0", background: "var(--ink-2)" }}>
      <div className="mobile-px" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>
        <Reveal style={{ textAlign: "center", marginBottom: 56 }}>
          <div className="eyebrow" style={{ justifyContent: "center", marginBottom: 16 }}>Intelligence Platform</div>
          <h2 style={{ fontFamily: "var(--font-clash)", fontSize: "clamp(1.8rem,3.5vw,3rem)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.08, marginBottom: 16 }}>
            AI-powered insights<br />
            <span style={{ background: "linear-gradient(120deg,#00FFCC,#00D4AA,#4FC3F7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>before the market moves</span>
          </h2>
          <p style={{ fontSize: "1.05rem", color: "var(--bone-2)", lineHeight: 1.75, maxWidth: 500, margin: "0 auto" }}>
            Our AI engine processes millions of data points per second — price action, news flow, sentiment, macro signals.
          </p>
        </Reveal>

        <div className="features-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 60}>
              <Link href={f.href} style={{
                display: "block", textDecoration: "none", color: "inherit",
                background: "var(--ink-3)", border: "1px solid var(--border)",
                borderRadius: 16, padding: "28px 24px",
                position: "relative", overflow: "hidden",
                transition: "border-color 0.2s, transform 0.25s",
              }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(0,212,170,0.25)";
                  el.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "var(--border)";
                  el.style.transform = "none";
                }}
              >
                <div style={{ width: 46, height: 46, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18, background: f.color, border: `1px solid ${f.border}` }}>
                  <f.icon size={22} style={{ color: "var(--jade)" }} />
                </div>
                <div style={{ fontFamily: "var(--font-clash)", fontSize: "1.02rem", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 9 }}>{f.title}</div>
                <p style={{ fontSize: "0.86rem", color: "var(--bone-2)", lineHeight: 1.7 }}>{f.desc}</p>
                <span style={{ position: "absolute", bottom: 24, right: 24, fontSize: "1rem", color: "var(--bone-4)", transition: "transform 0.2s, color 0.2s" }}>→</span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal style={{ textAlign: "center", marginTop: 44 }}>
          <Link href="/intelligence" style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "14px 32px", borderRadius: 7,
            background: "var(--jade)", color: "#03100A",
            fontFamily: "var(--font-clash)", fontSize: "0.95rem", fontWeight: 700,
            textDecoration: "none", boxShadow: "0 4px 20px rgba(0,212,170,0.25)",
          }}>
            Explore Intelligence Platform
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

// ── SIGNALS ───────────────────────────────────────────────────────────────────
const SIG_COLORS: Record<string, { bg: string; color: string; border: string; topBar: string }> = {
  BUY:   { bg: "rgba(0,212,170,0.1)",  color: "var(--jade)",            border: "rgba(0,212,170,0.2)",  topBar: "var(--jade)"    },
  SELL:  { bg: "rgba(255,71,87,0.1)",  color: "var(--crimson,#FF4757)", border: "rgba(255,71,87,0.2)",  topBar: "#FF4757"        },
  HOLD:  { bg: "rgba(255,179,71,0.1)", color: "var(--amber,#FFB347)",   border: "rgba(255,179,71,0.2)", topBar: "#FFB347"        },
  WATCH: { bg: "rgba(79,195,247,0.1)", color: "var(--sky,#4FC3F7)",     border: "rgba(79,195,247,0.2)", topBar: "#4FC3F7"        },
};

function Signals() {
  return (
    <section style={{ padding: "96px 0", background: "var(--ink-2)" }}>
      <div className="mobile-px" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>
        <Reveal style={{ textAlign: "center", marginBottom: 56 }}>
          <div className="eyebrow" style={{ justifyContent: "center", marginBottom: 16 }}>AI Signals</div>
          <h2 style={{ fontFamily: "var(--font-clash)", fontSize: "clamp(1.8rem,3.5vw,3rem)", fontWeight: 700, letterSpacing: "-0.03em" }}>
            Live intelligence, <span style={{ background: "linear-gradient(120deg,#00FFCC,#00D4AA,#4FC3F7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>zero noise</span>
          </h2>
        </Reveal>

        <div className="signals-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {AI_SIGNALS.map((sig, i) => {
            const c = SIG_COLORS[sig.signal];
            return (
              <Reveal key={sig.sym} delay={i * 60}>
                <div style={{
                  background: "var(--ink-3)", border: "1px solid var(--border)",
                  borderTop: `2px solid ${c.topBar}`,
                  borderRadius: 14, padding: 20,
                  transition: "border-color 0.2s, transform 0.22s",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                    <div>
                      <div style={{ fontFamily: "var(--font-clash)", fontSize: "1.02rem", fontWeight: 700, letterSpacing: "-0.02em" }}>{sig.sym}</div>
                      <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.67rem", color: "var(--bone-3)", marginTop: 2 }}>{sig.exch}</div>
                    </div>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", fontWeight: 600, letterSpacing: "0.06em", padding: "2px 8px", borderRadius: 2, background: c.bg, color: c.color, border: `1px solid ${c.border}` }}>
                      {sig.signal}
                    </span>
                  </div>
                  <div style={{ height: 3, background: "var(--ink-5)", borderRadius: 2, overflow: "hidden", marginBottom: 5 }}>
                    <div style={{ height: "100%", width: `${sig.conf}%`, background: "var(--jade)", borderRadius: 2 }} />
                  </div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.67rem", color: "var(--bone-3)", marginBottom: 10 }}>{sig.conf}% confidence</div>
                  <p style={{ fontSize: "0.8rem", color: "var(--bone-2)", lineHeight: 1.55, marginBottom: 9 }}>{sig.reason}</p>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem", fontWeight: 600, color: sig.up ? "var(--jade)" : "var(--crimson,#FF4757)" }}>{sig.pct} today</div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal style={{ textAlign: "center", marginTop: 36 }}>
          <Link href="/intelligence" style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "14px 32px", borderRadius: 7,
            background: "transparent", color: "var(--bone)",
            border: "1px solid var(--border-2)",
            fontFamily: "var(--font-clash)", fontSize: "0.95rem", fontWeight: 600,
            textDecoration: "none",
          }}>
            See Full Signal Dashboard →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

// ── NEWS PREVIEW ──────────────────────────────────────────────────────────────
function NewsPreview() {
  return (
    <section style={{ padding: "96px 0" }}>
      <div className="mobile-px" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>
        <Reveal style={{ marginBottom: 56 }}>
          <div className="eyebrow" style={{ marginBottom: 16 }}>News & Analysis</div>
          <h2 style={{ fontFamily: "var(--font-clash)", fontSize: "clamp(1.8rem,3.5vw,3rem)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.08 }}>
            Africa&apos;s financial pulse,<br />
            <span style={{ background: "linear-gradient(120deg,#00FFCC,#00D4AA,#4FC3F7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>in real time</span>
          </h2>
        </Reveal>

        <div className="news-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          {/* Featured */}
          <Reveal>
            <Link href="/news" style={{
              display: "flex", flexDirection: "column", textDecoration: "none", color: "inherit",
              background: "var(--ink-2)", border: "1px solid var(--border)",
              borderRadius: 18, overflow: "hidden",
              transition: "border-color 0.2s, transform 0.25s",
            }}
              onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(0,212,170,0.25)"; el.style.transform = "translateY(-4px)"; }}
              onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "var(--border)"; el.style.transform = "none"; }}
            >
              {/* Thumb */}
              <div style={{ height: 200, background: "linear-gradient(135deg,#071810,#0A2518)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg viewBox="0 0 400 200" fill="none" style={{ width: "100%", height: "100%" }}>
                  <rect width="400" height="200" fill="#071810" />
                  {[20,50,80,110,140,170,200,230,260,290,320,350].map((x, i) => {
                    const h = 30 + ((i * 37) % 100);
                    const up = i % 3 !== 2;
                    return <rect key={x} x={x} y={170 - h} width="22" height={h} rx="2" fill={up ? "rgba(0,212,170,0.6)" : "rgba(255,71,87,0.6)"} />;
                  })}
                  <polyline points="31,140 61,120 91,100 121,80 151,110 181,60 211,90 241,40 271,70 301,50 361,25" stroke="#00D4AA" strokeWidth="2" fill="none" />
                  <circle cx="361" cy="25" r="4" fill="#00D4AA" />
                  <text x="20" y="193" fill="rgba(0,212,170,0.4)" fontSize="8" fontFamily="monospace">NSE ALL-SHARE — 12M</text>
                </svg>
              </div>
              <div style={{ padding: "22px 22px", display: "flex", flexDirection: "column", flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 9, flexWrap: "wrap", marginBottom: 11 }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.61rem", fontWeight: 500, letterSpacing: "0.06em", padding: "2px 7px", borderRadius: 2, background: "rgba(0,212,170,0.08)", color: "var(--jade)", border: "1px solid rgba(0,212,170,0.15)" }}>NSE</span>
                  <span style={{ fontSize: "0.7rem", color: "var(--bone-3)" }}>2h ago · 4 min read</span>
                </div>
                <h3 style={{ fontFamily: "var(--font-clash)", fontSize: "1.1rem", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.28, marginBottom: 9 }}>{NEWS_ITEMS[0].title}</h3>
                <p style={{ fontSize: "0.86rem", color: "var(--bone-2)", lineHeight: 1.7, flex: 1, marginBottom: 16 }}>{NEWS_ITEMS[0].summary}</p>
                <div style={{ fontSize: "0.73rem", color: "var(--bone-3)" }}>{NEWS_ITEMS[0].src}</div>
              </div>
            </Link>
          </Reveal>

          {/* Side list */}
          <Reveal delay={100}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {NEWS_ITEMS.slice(1, 5).map((item, i) => {
                const colors: Record<string, string> = { NSE: "#00D4AA", JSE: "#4FC3F7", NGX: "#FF4757", EGX: "#FFB347", AfCFTA: "#00D4AA", Gold: "#FFB347", Fintech: "#8B5CF6", ESX: "#00D4AA" };
                const col = colors[item.tag] || "#00D4AA";
                return (
                  <Link key={item.id} href="/news" style={{
                    display: "flex", gap: 13, padding: "16px 0",
                    borderBottom: i < 3 ? "1px solid var(--border)" : "none",
                    textDecoration: "none", color: "inherit",
                    transition: "opacity 0.15s",
                  }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.75"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
                  >
                    <div style={{ width: 78, height: 62, borderRadius: 7, overflow: "hidden", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: `linear-gradient(135deg, color-mix(in srgb, ${col} 8%, #04080F), color-mix(in srgb, ${col} 14%, #04080F))` }}>
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: col, opacity: 0.8 }}>{item.tag}</span>
                    </div>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", fontWeight: 500, padding: "2px 6px", borderRadius: 2, background: `${col}14`, color: col, border: `1px solid ${col}30` }}>{item.tag}</span>
                        <span style={{ fontSize: "0.7rem", color: "var(--bone-3)" }}>{item.time}</span>
                      </div>
                      <div style={{ fontFamily: "var(--font-clash)", fontSize: "0.86rem", fontWeight: 600, lineHeight: 1.4, color: "var(--bone)" }}>{item.title}</div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </Reveal>
        </div>

        <Reveal style={{ textAlign: "center", marginTop: 36 }}>
          <Link href="/news" style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "14px 32px", borderRadius: 7,
            background: "transparent", color: "var(--bone)",
            border: "1px solid var(--border-2)",
            fontFamily: "var(--font-clash)", fontSize: "0.95rem", fontWeight: 600,
            textDecoration: "none",
          }}>
            All News & Analysis →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

// ── TESTIMONIALS ──────────────────────────────────────────────────────────────
function Testimonials() {
  const TESTIS = [
    { init: "AO", name: "Amara Okonkwo",  role: "Portfolio Manager, Lagos",         quote: "Finally, a platform that understands African market context. The NSE data quality and AI signals have transformed how I trade completely." },
    { init: "JN", name: "James Njoroge",  role: "Head of Equities, Nairobi",        quote: "The Swahili interface made our entire investment committee adopt the platform. World-class intelligence, genuinely built for us." },
    { init: "FM", name: "Fatima Mensah",  role: "CIO, African Growth Fund, Zürich", quote: "As a Swiss-based African fund manager I need both worlds seamlessly. Royallio is the first platform that genuinely delivers on that promise." },
  ];
  return (
    <section style={{ padding: "96px 0" }}>
      <div className="mobile-px" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>
        <Reveal style={{ textAlign: "center", marginBottom: 56 }}>
          <div className="eyebrow" style={{ justifyContent: "center", marginBottom: 16 }}>Trusted By</div>
          <h2 style={{ fontFamily: "var(--font-clash)", fontSize: "clamp(1.8rem,3.5vw,3rem)", fontWeight: 700, letterSpacing: "-0.03em" }}>
            Investors across <span style={{ background: "linear-gradient(120deg,#00FFCC,#00D4AA,#4FC3F7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>the continent</span>
          </h2>
        </Reveal>
        <div className="testi-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
          {TESTIS.map((t, i) => (
            <Reveal key={t.name} delay={i * 70}>
              <div style={{
                background: "var(--ink-2)", border: "1px solid var(--border)",
                borderRadius: 16, padding: 26,
                transition: "border-color 0.2s, transform 0.22s",
              }}>
                <div style={{ display: "flex", gap: 3, color: "var(--jade)", marginBottom: 14 }}>
                  {Array.from({ length: 5 }).map((_, si) => <StarIcon key={si} size={13} />)}
                </div>
                <p style={{ fontSize: "0.93rem", color: "var(--bone)", lineHeight: 1.7, fontStyle: "italic", marginBottom: 18 }}>&ldquo;{t.quote}&rdquo;</p>
                <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
                  <div style={{
                    width: 37, height: 37, borderRadius: "50%",
                    background: "linear-gradient(135deg,#007A62,var(--jade))",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontFamily: "var(--font-clash)", fontSize: "0.78rem", fontWeight: 700, color: "#03100A", flexShrink: 0,
                  }}>{t.init}</div>
                  <div>
                    <div style={{ fontSize: "0.84rem", fontWeight: 600 }}>{t.name}</div>
                    <div style={{ fontSize: "0.72rem", color: "var(--bone-3)" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CTA ───────────────────────────────────────────────────────────────────────
function CTA() {
  return (
    <section style={{ padding: "96px 0", background: "var(--ink-2)" }}>
      <div className="mobile-px" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>
        <Reveal>
          <div className="cta-card" style={{
            background: "var(--ink-3)", border: "1px solid rgba(0,212,170,0.18)",
            borderRadius: 24, padding: "72px 52px", textAlign: "center",
            position: "relative", overflow: "hidden",
          }}>
            <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 400, height: 200, background: "radial-gradient(ellipse,rgba(0,212,170,0.1),transparent 70%)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: 0, right: 0, width: 300, height: 200, background: "radial-gradient(ellipse at bottom right,rgba(79,195,247,0.06),transparent 70%)", pointerEvents: "none" }} />
            <div className="eyebrow" style={{ justifyContent: "center", marginBottom: 16 }}>Start Today</div>
            <h2 style={{ fontFamily: "var(--font-clash)", fontSize: "clamp(1.8rem,3.5vw,3rem)", fontWeight: 700, letterSpacing: "-0.03em", marginBottom: 14 }}>
              The future of African finance<br />is{" "}
              <span style={{ background: "linear-gradient(120deg,#00FFCC,#00D4AA,#4FC3F7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>intelligent</span>
            </h2>
            <p style={{ fontSize: "1.05rem", color: "var(--bone-2)", lineHeight: 1.75, maxWidth: 500, margin: "0 auto" }}>
              Join 2.4 million investors already using Royallio to navigate global and African markets.
            </p>
            <div className="cta-buttons" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 13, flexWrap: "wrap", marginTop: 32 }}>
              <Link href="#" style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "14px 32px", borderRadius: 7,
                background: "var(--jade)", color: "#03100A",
                fontFamily: "var(--font-clash)", fontSize: "0.95rem", fontWeight: 700,
                textDecoration: "none", boxShadow: "0 4px 20px rgba(0,212,170,0.28)",
              }}>
                Start Free — No Credit Card
              </Link>
              <Link href="#" style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "14px 32px", borderRadius: 7,
                background: "transparent", color: "var(--bone)",
                border: "1px solid var(--border-2)",
                fontFamily: "var(--font-clash)", fontSize: "0.95rem", fontWeight: 600,
                textDecoration: "none",
              }}>
                Schedule Demo
              </Link>
            </div>
            <p style={{ fontSize: "0.76rem", color: "var(--bone-3)", marginTop: 16 }}>14-day free trial · Cancel anytime · Swiss data privacy</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ── PAGE ──────────────────────────────────────────────────────────────────────
export default function HomePage() {
  const live = useLiveData();
  return (
    <>
      <Hero />
      <Stats />
      <AfricanMarkets />
      <Features />
      <Signals />
      <NewsPreview />
      <Testimonials />
      <CTA />
    </>
  );
}

"use client";

import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { NEWS_ITEMS } from "@/lib/data";
import { useLiveData } from "@/lib/useLiveData";

import { useState } from "react";
const s = {
  mono:    { fontFamily: "var(--font-mono)" }    as React.CSSProperties,
  display: { fontFamily: "var(--font-clash)" }   as React.CSSProperties,
};

const CATS = ["All", "Markets", "Economy", "Monetary Policy", "Fintech", "Commodities"];

const REGIONS = ["All Regions", "Pan-Africa", "East Africa", "West Africa", "Southern Africa", "North Africa", "Global"];

const TAG_COLORS: Record<string, string> = {
  NSE: "#00D4AA", JSE: "#4FC3F7", NGX: "#A78BFA", EGX: "#FFB347",
  AfCFTA: "#00FFCC", Fintech: "#FF4757", Gold: "#FFD700", ESX: "#00D4AA",
};

function NewsThumb({ tag, wide }: { tag: string; wide?: boolean }) {
  const color = TAG_COLORS[tag] || "#00D4AA";
  const w = wide ? 600 : 240;
  const h = wide ? 300 : 160;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} fill="none" style={{ width: "100%", height: "100%", display: "block" }}>
      <rect width={w} height={h} fill={`color-mix(in srgb, ${color} 6%, #04080F)`} />
      {wide && (
        <>
          <circle cx={w * 0.15} cy={h * 0.3} r={h * 0.4} fill={color} opacity="0.05" />
          <circle cx={w * 0.85} cy={h * 0.7} r={h * 0.5} fill={color} opacity="0.04" />
          <line x1="0" y1={h / 2} x2={w} y2={h / 2} stroke={color} strokeWidth="0.5" opacity="0.15" />
          <line x1={w / 2} y1="0" x2={w / 2} y2={h} stroke={color} strokeWidth="0.5" opacity="0.15" />
        </>
      )}
      <rect x={w / 2 - 32} y={h / 2 - 14} width={64} height={28} rx={4} fill={color} opacity="0.1" />
      <text x={w / 2} y={h / 2 + 5} fill={color} fontSize={wide ? 16 : 11}
        textAnchor="middle" fontFamily="monospace" fontWeight="500" opacity="0.85">{tag}</text>
    </svg>
  );
}

export default function NewsPage() {
  const [cat, setCat] = useState("All");
  const [region, setRegion] = useState("All Regions");

  const filtered = NEWS_ITEMS.filter(n =>
    (cat === "All" || n.cat === cat) &&
    (region === "All Regions" || n.region === region)
  );

  return (
    <>
      {/* Hero */}
      <section style={{ paddingTop: "calc(32px + 68px + 72px)", paddingBottom: 48, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <div style={{ position: "absolute", top: -120, left: -80, width: 600, height: 500, borderRadius: "50%", background: "radial-gradient(ellipse,rgba(0,212,170,0.06),transparent 70%)" }} />
          <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(0,212,170,0.035) 1px,transparent 1px),linear-gradient(90deg,rgba(0,212,170,0.035) 1px,transparent 1px)", backgroundSize: "52px 52px", maskImage: "radial-gradient(ellipse 90% 80% at 50% 0%,black,transparent)", WebkitMaskImage: "radial-gradient(ellipse 90% 80% at 50% 0%,black,transparent)" }} />
        </div>
        <div className="mobile-px" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px", position: "relative", zIndex: 1 }}>
          <Reveal><div className="eyebrow" style={{ marginBottom: 16 }}>News & Analysis</div></Reveal>
          <Reveal delay={80}>
            <h1 style={{ ...s.display, fontSize: "clamp(2.4rem,5vw,4.8rem)", fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1.04, marginBottom: 18 }}>
              Africa&apos;s financial pulse,<br />
              <span style={{ background: "linear-gradient(120deg,#00FFCC,#00D4AA,#4FC3F7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>in real time</span>
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p style={{ fontSize: "1.05rem", color: "var(--bone-2)", lineHeight: 1.75, maxWidth: 500 }}>
              Breaking market news, expert analysis, and AI-curated intelligence from across Africa and the world.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="mobile-px" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px 96px" }}>
        {/* Filters */}
        <Reveal>
          <div className="news-filters-row" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, flexWrap: "wrap", padding: "24px 0 32px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
              <span style={{ ...s.mono, fontSize: "0.65rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--bone-3)", whiteSpace: "nowrap" }}>Category</span>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {CATS.map(c => (
                  <button key={c} onClick={() => setCat(c)} style={{
                    padding: "6px 14px", borderRadius: 100, cursor: "pointer",
                    ...s.mono, fontSize: "0.78rem", fontWeight: 500,
                    background: cat === c ? "rgba(0,212,170,0.1)" : "var(--ink-2)",
                    border: `1px solid ${cat === c ? "rgba(0,212,170,0.25)" : "var(--border)"}`,
                    color: cat === c ? "var(--jade)" : "var(--bone-2)",
                    transition: "all 0.15s",
                  }}>{c}</button>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ ...s.mono, fontSize: "0.65rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--bone-3)", whiteSpace: "nowrap" }}>Region</span>
              <select value={region} onChange={e => setRegion(e.target.value)} style={{ background: "var(--ink-2)", border: "1px solid var(--border)", borderRadius: 8, padding: "7px 12px", color: "var(--bone-2)", fontSize: "0.82rem", outline: "none", fontFamily: "var(--font-cabinet)" }} aria-label="Filter by region">
                {REGIONS.map(r => <option key={r}>{r}</option>)}
              </select>
            </div>
          </div>
        </Reveal>

        {/* Featured story */}
        <Reveal>
          <Link href="#" className="news-featured" style={{
            display: "grid", gridTemplateColumns: "1fr 1fr",
            background: "var(--ink-2)", border: "1px solid var(--border)",
            borderRadius: 20, overflow: "hidden", marginBottom: 48,
            textDecoration: "none", color: "inherit",
            transition: "border-color 0.2s, transform 0.25s",
          }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(0,212,170,0.25)"; el.style.transform = "translateY(-3px)"; }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "var(--border)"; el.style.transform = "none"; }}>
            <div style={{ overflow: "hidden", minHeight: 300 }}>
              <NewsThumb tag={NEWS_ITEMS[0].tag} wide />
            </div>
            <div style={{ padding: 40, display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 9, flexWrap: "wrap", marginBottom: 14 }}>
                <span style={{ ...s.mono, fontSize: "0.61rem", fontWeight: 500, letterSpacing: "0.06em", padding: "2px 7px", borderRadius: 2, background: "rgba(0,212,170,0.08)", color: "var(--jade)", border: "1px solid rgba(0,212,170,0.15)" }}>{NEWS_ITEMS[0].tag}</span>
                <span style={{ fontSize: "0.72rem", color: "var(--bone-3)" }}>{NEWS_ITEMS[0].cat}</span>
                <span style={{ fontSize: "0.72rem", color: "var(--bone-3)" }}>{NEWS_ITEMS[0].time}</span>
                <span style={{ fontSize: "0.72rem", color: "var(--bone-3)" }}>{NEWS_ITEMS[0].read} read</span>
              </div>
              <h2 style={{ ...s.display, fontSize: "clamp(1.4rem,2.5vw,2rem)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.2, marginBottom: 16 }}>{NEWS_ITEMS[0].title}</h2>
              <p style={{ fontSize: "0.95rem", color: "var(--bone-2)", lineHeight: 1.75, flex: 1, marginBottom: 24 }}>{NEWS_ITEMS[0].summary}</p>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto" }}>
                <span style={{ fontSize: "0.75rem", color: "var(--bone-3)" }}>{NEWS_ITEMS[0].src}</span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 22px", borderRadius: 8, background: "var(--jade)", color: "#03100A", ...s.display, fontSize: "0.86rem", fontWeight: 700 }}>Read Full Story →</span>
              </div>
            </div>
          </Link>
        </Reveal>

        {/* Main grid */}
        <div className="news-main-grid" style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 40 }}>
          {/* Articles */}
          <div>
            <div style={{ ...s.display, fontSize: "1rem", fontWeight: 700, marginBottom: 20, paddingBottom: 12, borderBottom: "1px solid var(--border)" }}>
              Latest Stories
            </div>
            {(filtered.length > 0 ? filtered : NEWS_ITEMS).slice(1).map((item, i) => {
              const color = TAG_COLORS[item.tag] || "#00D4AA";
              return (
                <Reveal key={item.id} delay={i * 40}>
                  <Link href="#" style={{ display: "flex", gap: 20, padding: "24px 0", borderBottom: "1px solid var(--border)", textDecoration: "none", color: "inherit", transition: "opacity 0.15s" }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.opacity = "0.75"}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.opacity = "1"}>
                    <div style={{ width: 120, height: 80, borderRadius: 8, overflow: "hidden", flexShrink: 0 }}>
                      <NewsThumb tag={item.tag} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 9, flexWrap: "wrap", marginBottom: 8 }}>
                        <span style={{ ...s.mono, fontSize: "0.61rem", fontWeight: 500, padding: "2px 6px", borderRadius: 2, background: `${color}14`, color, border: `1px solid ${color}30` }}>{item.tag}</span>
                        <span style={{ fontSize: "0.72rem", color: "var(--bone-3)" }}>{item.cat}</span>
                        <span style={{ fontSize: "0.72rem", color: "var(--bone-3)" }}>{item.region}</span>
                      </div>
                      <h3 style={{ ...s.display, fontSize: "0.97rem", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.35, marginBottom: 8 }}>{item.title}</h3>
                      <p style={{ fontSize: "0.84rem", color: "var(--bone-2)", lineHeight: 1.65, marginBottom: 10 }}>{item.summary}</p>
                      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: "0.72rem", color: "var(--bone-3)" }}>
                        <span>{item.src}</span><span>·</span><span>{item.time}</span><span>·</span><span>{item.read} read</span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          {/* Sidebar */}
          <aside className="news-sidebar" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {/* Markets now */}
            <div style={{ background: "var(--ink-2)", border: "1px solid var(--border)", borderRadius: 16, padding: 20 }}>
              <div style={{ ...s.display, fontSize: "0.88rem", fontWeight: 700, marginBottom: 16 }}>Markets Now</div>
              {[
                { sym:"NSE 20",    val:"1,842", pct:"+0.67%", up:true  },
                { sym:"JSE Top 40",val:"78,432",pct:"+0.43%", up:true  },
                { sym:"EGX 30",    val:"24,817",pct:"+0.68%", up:true  },
                { sym:"NGX All",   val:"97,234",pct:"+0.45%", up:true  },
                { sym:"Bitcoin",   val:"$67,420",pct:"+1.86%",up:true  },
                { sym:"Gold",      val:"$2,312", pct:"+0.37%",up:true  },
              ].map(m => (
                <div key={m.sym} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 0", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ flex: 1, fontSize: "0.82rem", fontWeight: 500 }}>{m.sym}</span>
                  <span style={{ ...s.mono, fontSize: "0.8rem" }}>{m.val}</span>
                  <span style={{ ...s.mono, fontSize: "0.75rem", fontWeight: 600, color: m.up ? "var(--jade)" : "#FF4757" }}>{m.pct}</span>
                </div>
              ))}
              <Link href="/markets" style={{ display: "block", fontSize: "0.78rem", color: "var(--jade)", marginTop: 12, textDecoration: "none" }}>View All Markets →</Link>
            </div>

            {/* Trending */}
            <div style={{ background: "var(--ink-2)", border: "1px solid var(--border)", borderRadius: 16, padding: 20 }}>
              <div style={{ ...s.display, fontSize: "0.88rem", fontWeight: 700, marginBottom: 14 }}>Trending</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {["AfCFTA","NSE Earnings","JSE Tech","M-Pesa","Gold Rally","CBN Rates","Egyptian Pound","ESX Launch","Crypto Africa","AI Finance"].map(tag => (
                  <span key={tag} onClick={() => {}} style={{ padding: "4px 10px", borderRadius: 6, background: "var(--ink-3)", border: "1px solid var(--border)", ...s.mono, fontSize: "0.72rem", color: "var(--bone-2)", cursor: "pointer", transition: "all 0.15s" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,170,0.25)"; (e.currentTarget as HTMLElement).style.color = "var(--jade)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.color = "var(--bone-2)"; }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* AI Brief */}
            <div style={{ background: "var(--ink-2)", border: "1px solid rgba(0,212,170,0.15)", borderRadius: 16, padding: 20 }}>
              <div style={{ ...s.display, fontSize: "0.88rem", fontWeight: 700, marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
                <span className="pulse-dot" />AI Morning Brief
              </div>
              <p style={{ fontSize: "0.84rem", color: "var(--bone-2)", lineHeight: 1.7, marginBottom: 10 }}>
                African equity markets are broadly positive this session, led by telecoms (+2.34%) and technology (+4.12%). NSE outperforming on strong foreign inflows. Watch: NGX reaction to CBN rate decision at 14:00 WAT.
              </p>
              <div style={{ ...s.mono, fontSize: "0.68rem", color: "var(--bone-3)" }}>Generated by Royallio AI · 07:42 CET</div>
            </div>

            {/* Newsletter */}
            <div style={{ background: "var(--ink-2)", border: "1px solid var(--border)", borderRadius: 16, padding: 20 }}>
              <div style={{ ...s.display, fontSize: "0.88rem", fontWeight: 700, marginBottom: 8 }}>Daily Brief</div>
              <p style={{ fontSize: "0.85rem", color: "var(--bone-2)", marginBottom: 14 }}>Get Africa&apos;s top market stories before the opening bell.</p>
              <input type="email" placeholder="your@email.com" style={{ width: "100%", background: "var(--ink-3)", border: "1px solid var(--border)", borderRadius: 8, padding: "10px 14px", color: "var(--bone)", fontSize: "0.86rem", outline: "none", marginBottom: 10, fontFamily: "var(--font-cabinet)" }} />
              <button style={{ width: "100%", padding: "10px 0", borderRadius: 8, border: "none", cursor: "pointer", background: "var(--jade)", color: "#03100A", ...s.display, fontSize: "0.88rem", fontWeight: 700 }}>Subscribe</button>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

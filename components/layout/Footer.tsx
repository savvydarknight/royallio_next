"use client";

import { useState } from "react";
import Link from "next/link";
import { LogoMark } from "@/components/ui/Logo";
import { Flag } from "@/components/ui/Flag";
import { CheckIcon, PinIcon, MailIcon } from "@/components/ui/Icons";

const MARKET_STATUS = [
  { flag: "KE", name: "NSE",   open: true  },
  { flag: "ZA", name: "JSE",   open: true  },
  { flag: "EG", name: "EGX",   open: true  },
  { flag: "NG", name: "NGX",   open: true  },
  { flag: "GH", name: "GSE",   open: true  },
  { flag: "MA", name: "BVC",   open: true  },
  { flag: "GB", name: "LSE",   open: true  },
  { flag: "US", name: "NYSE",  open: true  },
  { flag: "JP", name: "TSE",   open: false },
  { flag: "DE", name: "XETRA", open: true  },
  { flag: "CN", name: "SSE",   open: false },
];

const FOOTER_LINKS = {
  Markets: [
    { label: "African Exchanges",  href: "/markets"          },
    { label: "Global Indices",     href: "/markets#global"   },
    { label: "Cryptocurrency",     href: "/markets#crypto"   },
    { label: "Forex & FX Rates",   href: "/markets#forex"    },
    { label: "Sector Performance", href: "/markets#sectors"  },
    { label: "ETFs & Funds",       href: "#"                 },
  ],
  Intelligence: [
    { label: "AI Signal Engine",   href: "/intelligence"             },
    { label: "Stock Screener",     href: "/intelligence#screener"    },
    { label: "Portfolio Analytics",href: "/intelligence#portfolio"   },
    { label: "Research Hub",       href: "/intelligence#research"    },
    { label: "Pricing Plans",      href: "/intelligence#plans"       },
  ],
  Company: [
    { label: "About Royallio",     href: "#" },
    { label: "Our Mission",        href: "#" },
    { label: "Careers",            href: "#", badge: "Hiring" },
    { label: "Press & Media",      href: "#" },
    { label: "Contact",            href: "#" },
  ],
  Resources: [
    { label: "News & Analysis",    href: "/news"     },
    { label: "Business Hub",       href: "/business" },
    { label: "API Documentation",  href: "#"         },
    { label: "Help Centre",        href: "#"         },
    { label: "Glossary",           href: "#"         },
  ],
};

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const year = new Date().getFullYear();

  const handleSubscribe = () => {
    if (email.includes("@")) {
      setSubscribed(true);
    }
  };

  const s = {
    mono: { fontFamily: "var(--font-mono)" } as React.CSSProperties,
    display: { fontFamily: "var(--font-clash)" } as React.CSSProperties,
  };

  return (
    <footer style={{ background: "var(--ink-2)", borderTop: "1px solid var(--border)", position: "relative" }}>
      {/* Top jade line */}
      <div style={{
        position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
        width: "40%", height: "1px",
        background: "linear-gradient(90deg, transparent, var(--jade), transparent)",
      }} />

      <div className="mobile-px" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>

        {/* Newsletter */}
        <div className="footer-newsletter" style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          gap: 28, padding: "36px 44px",
          background: "var(--ink-3)", border: "1px solid var(--border)",
          borderRadius: 18, margin: "52px 0 44px", flexWrap: "wrap",
        }}>
          <div>
            <h3 style={{ ...s.display, fontSize: "1.1rem", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 4 }}>
              Stay ahead of African markets
            </h3>
            <p style={{ fontSize: "0.86rem", color: "var(--bone-2)" }}>Daily intelligence briefing, before the opening bell.</p>
          </div>
          <div className="footer-newsletter-input-row" style={{ display: "flex", gap: 9, flexShrink: 0 }}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              style={{
                background: "var(--ink-2)", border: "1px solid var(--border)",
                borderRadius: 7, padding: "10px 15px",
                color: "var(--bone)", fontSize: "0.86rem", outline: "none", width: 220,
                fontFamily: "var(--font-cabinet)",
              }}
              onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
            />
            <button
              onClick={handleSubscribe}
              disabled={subscribed}
              style={{
                background: subscribed ? "var(--jade-dim)" : "var(--jade)",
                color: "#03100A", border: "none", borderRadius: 7,
                padding: "10px 20px", ...s.display,
                fontSize: "0.88rem", fontWeight: 700, cursor: subscribed ? "default" : "pointer",
              }}
            >
              {subscribed ? <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><CheckIcon size={14} /> Subscribed!</span> : "Subscribe"}
            </button>
          </div>
        </div>

        {/* Market status strip */}
        <div style={{
          display: "flex", alignItems: "center",
          borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)",
          overflowX: "auto", marginBottom: 44,
          scrollbarWidth: "none",
        }}>
          {MARKET_STATUS.map((m) => (
            <div key={m.name} style={{ display: "flex", alignItems: "center", gap: 7, padding: "13px 22px", flexShrink: 0, borderRight: "1px solid var(--border)" }}>
              <Flag code={m.flag} size={18} />
              <div>
                <div style={{ ...s.mono, fontSize: "0.68rem", fontWeight: 500, color: "var(--bone)" }}>{m.name}</div>
                <div style={{ ...s.mono, fontSize: "0.58rem", fontWeight: 600, letterSpacing: "0.06em", color: m.open ? "var(--jade)" : "var(--bone-3)" }}>
                  {m.open ? "OPEN" : "CLOSED"}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Grid */}
        <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", gap: 44, marginBottom: 44 }}>
          {/* Brand */}
          <div className="footer-brand" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <LogoMark size={28} />
              <span style={{ ...s.display, fontSize: "1.3rem", fontWeight: 700, letterSpacing: "-0.03em", color: "var(--bone)" }}>Royallio</span>
            </div>
            <p style={{ fontSize: "0.83rem", color: "var(--bone-2)", lineHeight: 1.7, maxWidth: 240 }}>
              Africa's premier financial intelligence platform — real-time data, AI analytics, local market integration.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {[
                { icon: PinIcon, text: "Bahnhofstrasse 10, 8001 Zürich, Switzerland" },
                { icon: MailIcon, text: "hello@royallio.com" },
              ].map((row) => (
                <div key={row.text} style={{ display: "flex", alignItems: "flex-start", gap: 7, fontSize: "0.76rem", color: "var(--bone-3)" }}>
                  <row.icon size={13} style={{ color: "var(--jade)", marginTop: 1, flexShrink: 0 }} />
                  {row.text}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 7 }}>
              {[["𝕏","X"],["in","LinkedIn"],["f","Facebook"],["▶","YouTube"]].map(([icon, label]) => (
                <a key={label} href="#" aria-label={label} style={{
                  width: 32, height: 32, borderRadius: 7,
                  background: "var(--ink-3)", border: "1px solid var(--border)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "0.78rem", color: "var(--bone-2)",
                  transition: "all 0.2s", textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "var(--jade)";
                  (e.currentTarget as HTMLElement).style.color = "#03100A";
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--jade)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "var(--ink-3)";
                  (e.currentTarget as HTMLElement).style.color = "var(--bone-2)";
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                }}>
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <p style={{ ...s.mono, fontSize: "0.6rem", fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--bone-3)", marginBottom: 16 }}>
                {section}
              </p>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} style={{ fontSize: "0.83rem", color: "var(--bone-2)", display: "flex", alignItems: "center", gap: 7, textDecoration: "none", transition: "color 0.15s, padding-left 0.18s" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--jade)"; (e.currentTarget as HTMLElement).style.paddingLeft = "4px"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--bone-2)"; (e.currentTarget as HTMLElement).style.paddingLeft = "0"; }}>
                      {link.label}
                      {"badge" in link && link.badge && (
                        <span style={{ ...s.mono, fontSize: "0.54rem", fontWeight: 600, padding: "2px 6px", borderRadius: 2, background: "rgba(0,212,170,0.1)", color: "var(--jade)", border: "1px solid rgba(0,212,170,0.2)" }}>
                          {link.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Regulatory */}
        <div style={{ padding: "18px 0", borderTop: "1px solid var(--border)" }}>
          <p style={{ fontSize: "0.7rem", color: "var(--bone-4)", lineHeight: 1.8, maxWidth: 860 }}>
            Royallio AG is registered in Switzerland. Financial data is provided for informational purposes only and does not constitute investment advice. Past performance is not indicative of future results. All investments carry risk. Please consult a licensed financial advisor before making investment decisions.
          </p>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "17px 0", borderTop: "1px solid var(--border)", flexWrap: "wrap", gap: 11 }}>
          <p style={{ fontSize: "0.76rem", color: "var(--bone-3)" }}>
            © {year} <strong style={{ color: "var(--bone-2)", fontWeight: 600 }}>Royallio AG</strong>. All rights reserved. royallio.com
          </p>
          <nav className="footer-legal-nav" style={{ display: "flex", gap: 18 }} aria-label="Legal">
            {["Privacy Policy", "Terms of Service", "Cookies", "Disclaimers"].map((l) => (
              <Link key={l} href="#" style={{ fontSize: "0.74rem", color: "var(--bone-3)", textDecoration: "none", transition: "color 0.15s" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--jade)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--bone-3)"; }}>
                {l}
              </Link>
            ))}
          </nav>
        </div>

      </div>
    </footer>
  );
}

"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { Ticker } from "@/components/ui/Ticker";
import { GlobeAfricaIcon, GlobeIcon, ForexIcon, RobotIcon, SearchIcon, BriefcaseIcon, ChartIcon } from "@/components/ui/Icons";

const NAV_ITEMS = [
  {
    label: "Markets",
    href: "/markets",
    children: [
      { icon: GlobeAfricaIcon, label: "African Markets",     desc: "NSE, JSE, EGX, NGX, GSE +",    href: "/markets", symbol: null as string | null },
      { icon: GlobeIcon, label: "Global Markets",       desc: "NYSE, NASDAQ, LSE, TSE +",      href: "/markets#global", symbol: null as string | null },
      { icon: null,  label: "Crypto & Digital",    desc: "BTC, ETH, SOL & 200+",          href: "/markets#crypto", symbol: "₿" as string | null },
      { icon: ForexIcon, label: "Forex & Commodities", desc: "FX pairs, Gold, Oil, Gas",       href: "/markets#forex", symbol: null as string | null },
    ],
  },
  {
    label: "Intelligence",
    href: "/intelligence",
    children: [
      { icon: RobotIcon, label: "AI Signal Engine",    desc: "Real-time buy/sell signals",     href: "/intelligence", symbol: null as string | null },
      { icon: SearchIcon, label: "Stock Screener",      desc: "Filter 14,000+ securities",      href: "/intelligence#screener", symbol: null as string | null },
      { icon: BriefcaseIcon, label: "Portfolio Tools",     desc: "Risk, allocation, tracking",     href: "/intelligence#portfolio", symbol: null as string | null },
      { icon: ChartIcon, label: "Research Hub",        desc: "Reports, analysis, insights",    href: "/intelligence#research", symbol: null as string | null },
    ],
  },
  { label: "News",     href: "/news" },
  { label: "Business", href: "/business" },
];

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openSearch = useCallback(() => {
    setSearchOpen(true);
    setMobileOpen(false);
  }, []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") { closeSearch(); setMobileOpen(false); }
      if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); openSearch(); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [openSearch, closeSearch]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <Ticker />

      {/* Main nav */}
      <nav
        className="fixed left-0 right-0 z-[1000] flex items-center transition-all duration-300"
        style={{
          top: "32px",
          height: "68px",
          background: scrolled ? "rgba(4,8,15,0.96)" : "transparent",
          borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        }}
      >
        <div className="w-full max-w-[1280px] mx-auto px-10 flex items-center justify-between"
          style={{ padding: "0 40px" }}>
          <Logo />

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-0 list-none" role="list">
            {NAV_ITEMS.map((item) => (
              <li key={item.label} className="nav-item relative">
                <Link
                  href={item.href}
                  className="flex items-center gap-1 px-[14px] py-2 rounded-md text-sm transition-all duration-150"
                  style={{
                    fontFamily: "var(--font-clash)",
                    fontWeight: 500,
                    fontSize: "0.85rem",
                    color: pathname === item.href ? "var(--bone)" : "var(--bone-2)",
                    background: pathname === item.href ? "rgba(255,255,255,0.05)" : "transparent",
                  }}
                >
                  {item.label}
                  {item.children && (
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" style={{ transition: "transform 0.2s" }}>
                      <path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  )}
                </Link>

                {/* Dropdown */}
                {item.children && (
                  <div className="nav-drop">
                    {item.children.map((child) => (
                      <Link key={child.label} href={child.href} className="flex items-center gap-3 px-3 py-[10px] rounded-[10px] transition-all duration-100 hover:bg-[var(--ink-5)]">
                        <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0"
                          style={{ background: "var(--ink-4)", color: "var(--jade)" }}>
                          {child.icon ? <child.icon size={16} /> : child.symbol}
                        </span>
                        <span>
                          <div className="text-sm font-medium" style={{ color: "var(--bone)", fontFamily: "var(--font-clash)" }}>{child.label}</div>
                          <div className="text-[0.7rem] mt-0.5" style={{ color: "var(--bone-3)" }}>{child.desc}</div>
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="flex items-center gap-2.5">
            {/* Live indicator */}
            <div className="hidden lg:flex items-center gap-1.5"
              style={{ fontFamily: "var(--font-mono)", fontSize: "0.63rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--jade)" }}>
              <span className="pulse-dot" />
              LIVE
            </div>

            {/* Search */}
            <button
              onClick={openSearch}
              className="hidden lg:flex items-center gap-1.5 px-3 py-[7px] rounded-md transition-all duration-150"
              style={{ background: "var(--ink-3)", border: "1px solid var(--border)", color: "var(--bone-2)", fontSize: "0.78rem" }}
              aria-label="Search"
            >
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M9.5 9.5L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--bone-3)", background: "var(--ink-4)", border: "1px solid var(--border)", borderRadius: "3px", padding: "1px 5px" }}>⌘K</span>
            </button>

            <Link href="#" className="hidden lg:flex items-center px-4 py-2 rounded-md text-sm transition-all duration-150"
              style={{ background: "var(--ink-3)", border: "1px solid var(--border)", color: "var(--bone-2)", fontFamily: "var(--font-clash)", fontWeight: 500 }}>
              Sign In
            </Link>
            <Link href="#" className="flex items-center px-4 py-2 rounded-md text-sm font-bold transition-all duration-200 hover:-translate-y-0.5"
              style={{ background: "var(--jade)", color: "#03100A", fontFamily: "var(--font-clash)", fontWeight: 700, boxShadow: "0 4px 20px rgba(0,212,170,0.25)" }}>
              Get Started
            </Link>

            {/* Hamburger */}
            <button
              className="lg:hidden flex flex-col gap-[5px] p-1.5 rounded-md border-none bg-transparent"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <span className="block w-5 h-[1.5px] rounded transition-all duration-200"
                style={{ background: "var(--bone)", transform: mobileOpen ? "rotate(45deg) translate(4.5px,4.5px)" : "none" }} />
              <span className="block w-5 h-[1.5px] rounded transition-all duration-200"
                style={{ background: "var(--bone)", opacity: mobileOpen ? 0 : 1, transform: mobileOpen ? "scaleX(0)" : "none" }} />
              <span className="block w-5 h-[1.5px] rounded transition-all duration-200"
                style={{ background: "var(--bone)", transform: mobileOpen ? "rotate(-45deg) translate(4.5px,-4.5px)" : "none" }} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className="fixed inset-0 z-[998] flex flex-col transition-opacity duration-250"
        style={{
          background: "var(--ink)",
          paddingTop: "calc(32px + 68px + 24px)",
          padding: "calc(32px + 68px + 24px) 28px 40px",
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? "all" : "none",
        }}
        aria-hidden={!mobileOpen}
      >
        {NAV_ITEMS.map((item) => (
          <Link key={item.label} href={item.href}
            className="block py-[14px] border-b transition-all duration-150"
            style={{
              fontFamily: "var(--font-clash)",
              fontSize: "2.2rem",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: "var(--bone)",
              borderColor: "var(--border)",
            }}
            onClick={() => setMobileOpen(false)}
          >
            {item.label}
          </Link>
        ))}
        <div className="flex gap-3 mt-auto pt-8">
          <Link href="#" className="flex-1 flex justify-center items-center py-3 rounded-md text-sm font-medium"
            style={{ background: "var(--ink-3)", border: "1px solid var(--border)", color: "var(--bone-2)", fontFamily: "var(--font-clash)", fontWeight: 500 }}>
            Sign In
          </Link>
          <Link href="#" className="flex-1 flex justify-center items-center py-3 rounded-md text-sm font-bold"
            style={{ background: "var(--jade)", color: "#03100A", fontFamily: "var(--font-clash)", fontWeight: 700 }}>
            Get Started
          </Link>
        </div>
      </div>

      {/* Search overlay */}
      <div
        className="fixed inset-0 z-[1002] flex flex-col items-center transition-opacity duration-200"
        style={{
          background: "rgba(4,8,15,0.96)",
          backdropFilter: "blur(24px)",
          paddingTop: "130px",
          opacity: searchOpen ? 1 : 0,
          pointerEvents: searchOpen ? "all" : "none",
        }}
        aria-hidden={!searchOpen}
        onClick={(e) => { if (e.target === e.currentTarget) closeSearch(); }}
      >
        <div className="w-full max-w-[620px] px-5">
          <div className="flex items-center gap-3 rounded-2xl p-4 mb-5"
            style={{ background: "var(--ink-3)", border: "1px solid var(--border-2)" }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" style={{ color: "var(--bone-3)", flexShrink: 0 }}>
              <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
              <path d="M13 13L16 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <input
              autoFocus
              type="text"
              placeholder="Search markets, stocks, news…"
              className="flex-1 bg-transparent border-none outline-none"
              style={{ fontFamily: "var(--font-clash)", fontSize: "1.4rem", fontWeight: 600, letterSpacing: "-0.02em", color: "var(--bone)" }}
            />
            <button onClick={closeSearch}
              className="px-2 py-1 rounded text-xs cursor-pointer"
              style={{ fontFamily: "var(--font-mono)", color: "var(--bone-3)", background: "var(--ink-4)", border: "1px solid var(--border)" }}>
              ESC
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {["NSE", "JSE", "Bitcoin", "Gold", "Safaricom", "EGX30", "USD/KES", "Naspers"].map((tag) => (
              <span key={tag} className="px-3 py-1.5 rounded-md cursor-pointer transition-all duration-150"
                style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: "var(--bone-2)", background: "var(--ink-3)", border: "1px solid var(--border)" }}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

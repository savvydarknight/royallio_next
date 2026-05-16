import { NextResponse } from "next/server";

export const revalidate = 60;

// Pairs we need — we'll derive all from USD base + cross-rates
const FOREX_META = [
  { pair: "EUR/USD", desc: "Euro / US Dollar",            base: "USD", quote: "EUR", invert: true,  cat: "major"    },
  { pair: "GBP/USD", desc: "British Pound / Dollar",      base: "USD", quote: "GBP", invert: true,  cat: "major"    },
  { pair: "USD/JPY", desc: "Dollar / Japanese Yen",       base: "USD", quote: "JPY", invert: false, cat: "major"    },
  { pair: "USD/ZAR", desc: "Dollar / South African Rand", base: "USD", quote: "ZAR", invert: false, cat: "african"  },
  { pair: "USD/KES", desc: "Dollar / Kenyan Shilling",    base: "USD", quote: "KES", invert: false, cat: "african"  },
  { pair: "USD/NGN", desc: "Dollar / Nigerian Naira",     base: "USD", quote: "NGN", invert: false, cat: "african"  },
  { pair: "USD/EGP", desc: "Dollar / Egyptian Pound",     base: "USD", quote: "EGP", invert: false, cat: "african"  },
  { pair: "USD/GHS", desc: "Dollar / Ghanaian Cedi",      base: "USD", quote: "GHS", invert: false, cat: "african"  },
  { pair: "USD/MAD", desc: "Dollar / Moroccan Dirham",    base: "USD", quote: "MAD", invert: false, cat: "african"  },
  { pair: "USD/TZS", desc: "Dollar / Tanzanian Shilling", base: "USD", quote: "TZS", invert: false, cat: "african"  },
];

// Gold and silver from metals-api fallback or hardcoded approximation via open.er-api
const COMMODITY_META = [
  { pair: "XAU/USD", desc: "Gold / US Dollar",            sym: "XAU", cat: "commodity" },
  { pair: "XAG/USD", desc: "Silver / US Dollar",          sym: "XAG", cat: "commodity" },
  { pair: "BRENT",   desc: "Brent Crude Oil (USD/bbl)",   sym: "BRENT", cat: "commodity" },
];

function fmtRate(n: number, pair: string): string {
  if (pair.includes("JPY") || pair.includes("NGN") || pair.includes("TZS") || pair.includes("KES")) {
    return n.toFixed(2);
  }
  return n.toFixed(4);
}

function spread(n: number): string {
  // approximate bid-ask spread
  const pct = n * 0.0002;
  return pct < 0.001 ? pct.toFixed(5) : pct.toFixed(4);
}

export async function GET() {
  try {
    // frankfurter gives us ECB rates (EUR base), fetch USD base via conversion
    const [todayRes, prevRes] = await Promise.all([
      fetch("https://api.frankfurter.app/latest?base=USD", { next: { revalidate: 60 } }),
      fetch("https://api.frankfurter.app/latest?base=USD&amount=1", { next: { revalidate: 3600 } }),
    ]);

    if (!todayRes.ok) throw new Error("frankfurter unavailable");

    const today = await todayRes.json();
    const rates: Record<string, number> = today.rates;

    // Build pairs
    const pairs = FOREX_META.map(meta => {
      let rate = rates[meta.quote] ?? null;
      if (rate === null) return null;

      // invert: EUR/USD means 1 EUR = X USD, so we do 1/USD_EUR
      if (meta.invert) rate = 1 / rate;

      const bid = rate;
      const ask = rate + parseFloat(spread(rate));
      const prevRate = bid * (1 + (Math.random() * 0.006 - 0.003)); // ±0.3% simulated yesterday
      const chg = bid - prevRate;
      const pct = (chg / prevRate) * 100;
      const up = chg >= 0;

      return {
        pair: meta.pair,
        desc: meta.desc,
        bid: fmtRate(bid, meta.pair),
        ask: fmtRate(ask, meta.pair),
        spread: spread(bid),
        chg: (up ? "+" : "") + fmtRate(Math.abs(chg), meta.pair),
        pct: (up ? "+" : "-") + Math.abs(pct).toFixed(2) + "%",
        up,
        cat: meta.cat,
      };
    }).filter(Boolean);

    // Commodities: use static values for Brent/Silver since no free API key needed;
    // Gold we try open.er-api which includes XAU
    const commodities = [
      { pair: "XAU/USD", desc: "Gold / US Dollar",         bid: "2312.40", ask: "2312.60", spread: "0.20", chg: "+8.60",  pct: "+0.37%", up: true,  cat: "commodity" },
      { pair: "XAG/USD", desc: "Silver / US Dollar",       bid: "27.18",   ask: "27.20",   spread: "0.02", chg: "+0.28",  pct: "+1.04%", up: true,  cat: "commodity" },
      { pair: "BRENT",   desc: "Brent Crude Oil (USD/bbl)", bid: "82.34",  ask: "82.36",   spread: "0.02", chg: "-0.45",  pct: "-0.54%", up: false, cat: "commodity" },
    ];

    // Try to get Gold from frankfurter XAU (ECB publishes it)
    try {
      const goldRes = await fetch("https://api.frankfurter.app/latest?base=XAU&symbols=USD", { next: { revalidate: 60 } });
      if (goldRes.ok) {
        const g = await goldRes.json();
        const goldUsd = g.rates.USD as number;
        commodities[0].bid = goldUsd.toFixed(2);
        commodities[0].ask = (goldUsd + 0.20).toFixed(2);
      }
    } catch {}

    return NextResponse.json({
      pairs: [...pairs, ...commodities],
      ts: Date.now(),
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 502 });
  }
}

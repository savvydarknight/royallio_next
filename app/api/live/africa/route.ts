import { NextResponse } from "next/server";

export const revalidate = 30;

// Confirmed real, free Yahoo Finance symbols for African market indices.
// Most African exchanges (NGX, GSE, BRVM, BVC, DSE, USE, ZSE, BSE, LuSE) have
// no free live data feed anywhere — those stay on static reference data
// (lib/data.ts, flagged live:false) rather than being faked here.
const SYMBOLS = {
  "^J200.JO": { id: "JSE", name: "JSE Top 40" },          // South Africa — real
  "^CASE30":  { id: "EGX", name: "EGX 30" },               // Egypt — real
  "FNKEN2.L": { id: "NSE", name: "FTSE NSE Kenya 25" },    // Kenya — real (proxy index; LSE-listed, USD)
};

async function fetchYahooQuotes(symbols: string[]) {
  const joined = symbols.map(encodeURIComponent).join(",");
  const url = `https://query1.finance.yahoo.com/v7/finance/quote?symbols=${joined}&fields=regularMarketPrice,regularMarketChange,regularMarketChangePercent,regularMarketVolume,marketState`;
  const res = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible)", "Accept": "application/json" },
    next: { revalidate: 30 },
  });
  if (!res.ok) throw new Error(`Yahoo ${res.status}`);
  const j = await res.json();
  return j.quoteResponse?.result ?? [];
}

function fmtVol(n: number): string {
  if (!n) return "—";
  if (n >= 1e9) return (n / 1e9).toFixed(1) + "B";
  if (n >= 1e6) return (n / 1e6).toFixed(1) + "M";
  if (n >= 1e3) return (n / 1e3).toFixed(0) + "K";
  return String(n);
}

export async function GET() {
  try {
    const syms = Object.keys(SYMBOLS);
    const quotes = await fetchYahooQuotes(syms);

    const updates: Record<string, any> = {};
    for (const q of quotes) {
      const meta = SYMBOLS[q.symbol as keyof typeof SYMBOLS];
      if (!meta) continue;
      const val = q.regularMarketPrice ?? 0;
      const chg = q.regularMarketChange ?? 0;
      const pct = q.regularMarketChangePercent ?? 0;
      updates[meta.id] = {
        indexName: meta.name,
        val,
        chg: parseFloat(chg.toFixed(2)),
        pct: parseFloat(pct.toFixed(2)),
        vol: fmtVol(q.regularMarketVolume ?? 0),
        up: chg >= 0,
        status: ["REGULAR", "PRE", "POST"].includes(q.marketState) ? "OPEN" : "CLOSED",
      };
    }

    return NextResponse.json({ updates, ts: Date.now() });
  } catch (err: any) {
    return NextResponse.json({ error: err.message, updates: {} }, { status: 502 });
  }
}

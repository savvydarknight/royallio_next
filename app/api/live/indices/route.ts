import { NextResponse } from "next/server";

export const revalidate = 30;

// Yahoo Finance symbols for all our indices + stocks
const SYMBOLS = {
  // Global indices
  "^GSPC":  { id: "SP500",  flag: "🇺🇸", name: "S&P 500",        country: "United States", city: "New York",   region: "americas", type: "index" },
  "^NDX":   { id: "NDX",    flag: "🇺🇸", name: "NASDAQ 100",     country: "United States", city: "New York",   region: "americas", type: "index" },
  "^DJI":   { id: "DOW",    flag: "🇺🇸", name: "Dow Jones",      country: "United States", city: "New York",   region: "americas", type: "index" },
  "^FTSE":  { id: "FTSE",   flag: "🇬🇧", name: "FTSE 100",       country: "UK",            city: "London",     region: "europe",   type: "index" },
  "^GDAXI": { id: "DAX",    flag: "🇩🇪", name: "DAX 40",         country: "Germany",       city: "Frankfurt",  region: "europe",   type: "index" },
  "^FCHI":  { id: "CAC",    flag: "🇫🇷", name: "CAC 40",         country: "France",        city: "Paris",      region: "europe",   type: "index" },
  "^SSMI":  { id: "SMI",    flag: "🇨🇭", name: "Swiss MI",       country: "Switzerland",   city: "Zürich",     region: "europe",   type: "index" },
  "^N225":  { id: "NKY",    flag: "🇯🇵", name: "Nikkei 225",     country: "Japan",         city: "Tokyo",      region: "asia",     type: "index" },
  "000001.SS": { id: "SHCOMP", flag: "🇨🇳", name: "Shanghai Comp.", country: "China",      city: "Shanghai",   region: "asia",     type: "index" },
  "^BSESN": { id: "SENSEX", flag: "🇮🇳", name: "BSE Sensex",     country: "India",         city: "Mumbai",     region: "asia",     type: "index" },
  "^HSI":   { id: "HSI",    flag: "🇭🇰", name: "Hang Seng",      country: "Hong Kong",     city: "Hong Kong",  region: "asia",     type: "index" },
  // Top stocks
  "SCOM.NR": { id: "SCOM", flag: "🇰🇪", exch: "NSE", name: "Safaricom PLC",         sector: "Telecoms",   type: "stock" },
  "NPNj.J":  { id: "NPN",  flag: "🇿🇦", exch: "JSE", name: "Naspers Limited",        sector: "Technology", type: "stock" },
  "MTN.J":   { id: "MTN",  flag: "🇿🇦", exch: "JSE", name: "MTN Group Limited",      sector: "Telecoms",   type: "stock" },
  "KCBG.NR": { id: "KCB",  flag: "🇰🇪", exch: "NSE", name: "KCB Group PLC",          sector: "Banking",    type: "stock" },
  "GTCO.LG": { id: "GTCO", flag: "🇳🇬", exch: "NGX", name: "Guaranty Trust Holding", sector: "Banking",    type: "stock" },
  "COMI.CA": { id: "COMI", flag: "🇪🇬", exch: "EGX", name: "Commercial Intl Bank",   sector: "Banking",    type: "stock" },
  "AGL.J":   { id: "AGL",  flag: "🇿🇦", exch: "JSE", name: "Anglo American PLC",     sector: "Mining",     type: "stock" },
  "EABL.NR": { id: "EABL", flag: "🇰🇪", exch: "NSE", name: "East African Breweries", sector: "Consumer",   type: "stock" },
};

function fmtVol(n: number): string {
  if (!n) return "—";
  if (n >= 1e9) return (n / 1e9).toFixed(1) + "B";
  if (n >= 1e6) return (n / 1e6).toFixed(1) + "M";
  if (n >= 1e3) return (n / 1e3).toFixed(0) + "K";
  return String(n);
}

function marketStatus(marketState: string): "OPEN" | "CLOSED" {
  return marketState === "REGULAR" || marketState === "PRE" || marketState === "POST" ? "OPEN" : "CLOSED";
}

async function fetchYahooQuotes(symbols: string[]) {
  const joined = symbols.join("%2C");
  const url = `https://query1.finance.yahoo.com/v7/finance/quote?symbols=${joined}&fields=regularMarketPrice,regularMarketChange,regularMarketChangePercent,regularMarketVolume,regularMarketPreviousClose,marketState`;
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (compatible)",
      "Accept": "application/json",
    },
    next: { revalidate: 30 },
  });
  if (!res.ok) throw new Error(`Yahoo ${res.status}`);
  const j = await res.json();
  return j.quoteResponse?.result ?? [];
}

export async function GET() {
  try {
    const syms = Object.keys(SYMBOLS);
    const quotes = await fetchYahooQuotes(syms);

    const indices: any[] = [];
    const stocks: any[] = [];

    for (const q of quotes) {
      const meta = SYMBOLS[q.symbol as keyof typeof SYMBOLS];
      if (!meta) continue;

      const val = q.regularMarketPrice ?? 0;
      const chg = q.regularMarketChange ?? 0;
      const pct = q.regularMarketChangePercent ?? 0;
      const vol = fmtVol(q.regularMarketVolume ?? 0);
      const up = chg >= 0;
      const status = marketStatus(q.marketState ?? "CLOSED");

      if (meta.type === "index") {
        const m = meta as any;
        indices.push({
          id: m.id,
          flag: m.flag,
          exch: m.id,
          name: m.name,
          country: m.country,
          city: m.city,
          val,
          chg: parseFloat(chg.toFixed(2)),
          pct: parseFloat(pct.toFixed(2)),
          vol,
          status,
          region: m.region,
          up,
        });
      } else {
        const m = meta as any;
        const currency = q.currency ?? "";
        const prefix = currency === "GBp" ? "GBX" : currency === "USD" ? "$" : currency;
        const priceStr = prefix === "$"
          ? `$${val.toLocaleString("en-US", { maximumFractionDigits: 2 })}`
          : `${currency} ${val.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

        stocks.push({
          sym: m.id,
          name: m.name,
          exch: m.exch,
          flag: m.flag,
          price: priceStr,
          chg: (up ? "+" : "") + chg.toFixed(2),
          pct: (up ? "+" : "") + pct.toFixed(2) + "%",
          up,
          cap: "—",
          vol,
          sector: (m as any).sector ?? "—",
        });
      }
    }

    return NextResponse.json({ indices, stocks, ts: Date.now() });
  } catch (err: any) {
    // Return empty on failure — client falls back to static data
    return NextResponse.json({ error: err.message, indices: [], stocks: [] }, { status: 502 });
  }
}

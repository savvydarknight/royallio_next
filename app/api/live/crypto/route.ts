import { NextResponse } from "next/server";

export const revalidate = 30; // cache 30s on server

const COIN_IDS = [
  "bitcoin", "ethereum", "solana", "binancecoin",
  "ripple", "avalanche-2", "cardano", "chainlink",
  "polkadot", "uniswap",
];

const COIN_MAP: Record<string, { sym: string; name: string; icon: string; dom?: string }> = {
  bitcoin:       { sym: "BTC",  name: "Bitcoin",   icon: "₿",  dom: undefined },
  ethereum:      { sym: "ETH",  name: "Ethereum",  icon: "Ξ",  dom: undefined },
  solana:        { sym: "SOL",  name: "Solana",    icon: "◎"  },
  binancecoin:   { sym: "BNB",  name: "BNB",       icon: "⬡"  },
  ripple:        { sym: "XRP",  name: "XRP",       icon: "✕"  },
  "avalanche-2": { sym: "AVAX", name: "Avalanche", icon: "△"  },
  cardano:       { sym: "ADA",  name: "Cardano",   icon: "◈"  },
  chainlink:     { sym: "LINK", name: "Chainlink", icon: "⬡"  },
  polkadot:      { sym: "DOT",  name: "Polkadot",  icon: "●"  },
  uniswap:       { sym: "UNI",  name: "Uniswap",   icon: "🦄" },
};

function fmtPrice(n: number): string {
  if (n >= 1000) return "$" + n.toLocaleString("en-US", { maximumFractionDigits: 2 });
  if (n >= 1) return "$" + n.toFixed(2);
  return "$" + n.toFixed(4);
}

function fmtCap(n: number): string {
  if (n >= 1e12) return "$" + (n / 1e12).toFixed(2) + "T";
  if (n >= 1e9)  return "$" + (n / 1e9).toFixed(1) + "B";
  if (n >= 1e6)  return "$" + (n / 1e6).toFixed(1) + "M";
  return "$" + n.toLocaleString();
}

function fmtVol(n: number): string {
  if (n >= 1e9) return "$" + (n / 1e9).toFixed(1) + "B";
  if (n >= 1e6) return "$" + (n / 1e6).toFixed(1) + "M";
  return "$" + n.toLocaleString();
}

export async function GET() {
  try {
    const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${COIN_IDS.join(",")}&order=market_cap_desc&per_page=20&page=1&sparkline=true&price_change_percentage=24h`;

    const res = await fetch(url, {
      next: { revalidate: 30 },
      headers: { "Accept": "application/json" },
    });

    if (!res.ok) throw new Error(`CoinGecko ${res.status}`);

    const raw = await res.json();

    // Get BTC dominance
    let btcDom = "52.4%";
    let ethDom = "15.1%";
    try {
      const globalRes = await fetch("https://api.coingecko.com/api/v3/global", { next: { revalidate: 60 } });
      if (globalRes.ok) {
        const g = await globalRes.json();
        btcDom = (g.data.market_cap_percentage.btc as number).toFixed(1) + "%";
        ethDom = (g.data.market_cap_percentage.eth as number).toFixed(1) + "%";
      }
    } catch {}

    const assets = raw.map((coin: any, idx: number) => {
      const meta = COIN_MAP[coin.id] || { sym: coin.symbol.toUpperCase(), name: coin.name, icon: "○" };
      const pct = coin.price_change_percentage_24h ?? 0;
      const up = pct >= 0;
      const pnum = coin.current_price;

      // sparkline: last 7 data points from CoinGecko sparkline (168 points = 7 days hourly)
      const spark: number[] = coin.sparkline_in_7d?.price ?? [];
      // Take last 20 points for display
      const sparkSlice = spark.length >= 20 ? spark.slice(-20) : spark;

      let dom: string | undefined;
      if (coin.id === "bitcoin") dom = btcDom;
      if (coin.id === "ethereum") dom = ethDom;

      return {
        sym: meta.sym,
        name: meta.name,
        icon: meta.icon,
        price: fmtPrice(pnum),
        pnum,
        pct: (up ? "+" : "") + pct.toFixed(2) + "%",
        up,
        cap: fmtCap(coin.market_cap ?? 0),
        vol24: fmtVol(coin.total_volume ?? 0),
        dom,
        spark: sparkSlice,
      };
    });

    return NextResponse.json({ assets, ts: Date.now() });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 502 });
  }
}

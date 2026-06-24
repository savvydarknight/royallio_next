"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import * as StaticData from "./data";

export interface LiveDataState {
  crypto: typeof StaticData.CRYPTO_ASSETS;
  forex: typeof StaticData.FOREX_PAIRS;
  indices: typeof StaticData.GLOBAL_MARKETS;
  stocks: typeof StaticData.TOP_STOCKS;
  africanMarkets: typeof StaticData.AFRICAN_MARKETS;
  loading: boolean;
  lastUpdate: number;
  error?: string;
}

const POLL_INTERVAL = 15000; // 15 seconds
const CACHE_TTL = 30000; // 30 seconds

let cachedData: LiveDataState | null = null;
let cacheTime = 0;

export function useLiveData(): LiveDataState {
  const [state, setState] = useState<LiveDataState>(() => {
    // Initial fallback to static data
    return {
      crypto: StaticData.CRYPTO_ASSETS,
      forex: StaticData.FOREX_PAIRS,
      indices: StaticData.GLOBAL_MARKETS,
      stocks: StaticData.TOP_STOCKS,
      africanMarkets: StaticData.AFRICAN_MARKETS,
      loading: true,
      lastUpdate: Date.now(),
    };
  });

  const pollRef = useRef<NodeJS.Timeout | null>(null);
  const isMountedRef = useRef(true);

  const fetchLiveData = useCallback(async () => {
    // Use cache if available
    if (cachedData && Date.now() - cacheTime < CACHE_TTL) {
      if (isMountedRef.current) {
        setState(cachedData);
      }
      return;
    }

    try {
      const [cryptoRes, forexRes, indicesRes, africaRes] = await Promise.all([
        fetch("/api/live/crypto", { cache: "no-store" }),
        fetch("/api/live/forex", { cache: "no-store" }),
        fetch("/api/live/indices", { cache: "no-store" }),
        fetch("/api/live/africa", { cache: "no-store" }),
      ]);

      let crypto = StaticData.CRYPTO_ASSETS;
      let forex = StaticData.FOREX_PAIRS;
      let indices = StaticData.GLOBAL_MARKETS;
      let stocks = StaticData.TOP_STOCKS;
      let africanMarkets = StaticData.AFRICAN_MARKETS;
      let error: string | undefined;

      // Parse crypto
      if (cryptoRes.ok) {
        try {
          const data = await cryptoRes.json();
          if (data.assets && Array.isArray(data.assets)) {
            crypto = data.assets.map((a: any) => ({
              sym: a.sym,
              name: a.name,
              icon: a.icon,
              price: a.price,
              pnum: a.pnum,
              pct: a.pct,
              up: a.up,
              cap: a.cap,
              vol24: a.vol24,
              dom: a.dom,
            }));
          }
        } catch (e) {
          console.error("Crypto parse error:", e);
        }
      }

      // Parse forex
      if (forexRes.ok) {
        try {
          const data = await forexRes.json();
          if (data.pairs && Array.isArray(data.pairs)) {
            forex = data.pairs.map((p: any) => ({
              pair: p.pair,
              desc: p.desc,
              bid: p.bid,
              ask: p.ask,
              spread: p.spread,
              chg: p.chg,
              pct: p.pct,
              up: p.up,
              cat: p.cat,
            }));
          }
        } catch (e) {
          console.error("Forex parse error:", e);
        }
      }

      // Parse indices
      if (indicesRes.ok) {
        try {
          const data = await indicesRes.json();
          if (data.indices && Array.isArray(data.indices)) {
            indices = data.indices.map((i: any) => ({
              id: i.id,
              flag: i.flag,
              exch: i.exch,
              name: i.name,
              country: i.country,
              city: i.city,
              val: i.val,
              chg: i.chg,
              pct: i.pct,
              vol: i.vol,
              status: i.status,
              region: i.region,
              up: i.up,
            }));
          }
          if (data.stocks && Array.isArray(data.stocks)) {
            stocks = data.stocks.map((s: any) => ({
              sym: s.sym,
              name: s.name,
              exch: s.exch,
              flag: s.flag,
              price: s.price,
              chg: s.chg,
              pct: s.pct,
              up: s.up,
              cap: s.cap,
              vol: s.vol,
              sector: s.sector,
            }));
          }
        } catch (e) {
          console.error("Indices parse error:", e);
        }
      }

      // Parse African indices (only JSE/EGX/Kenya have a real free feed)
      if (africaRes.ok) {
        try {
          const data = await africaRes.json();
          if (data.updates) {
            africanMarkets = StaticData.AFRICAN_MARKETS.map((m) => {
              const u = data.updates[m.id];
              if (!u) return m;
              return {
                ...m,
                val: u.val,
                chg: u.chg,
                pct: u.pct,
                vol: u.vol,
                up: u.up,
                status: u.status,
                live: true,
              };
            });
          }
        } catch (e) {
          console.error("Africa parse error:", e);
        }
      }

      const newState: LiveDataState = {
        crypto,
        forex,
        indices,
        stocks,
        africanMarkets,
        loading: false,
        lastUpdate: Date.now(),
        error,
      };

      cachedData = newState;
      cacheTime = Date.now();

      if (isMountedRef.current) {
        setState(newState);
      }
    } catch (err) {
      console.error("Live data fetch error:", err);
      if (isMountedRef.current) {
        setState((prev) => ({
          ...prev,
          loading: false,
          error: err instanceof Error ? err.message : "Failed to fetch live data",
        }));
      }
    }
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    fetchLiveData();
    pollRef.current = setInterval(fetchLiveData, POLL_INTERVAL);

    return () => {
      isMountedRef.current = false;
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [fetchLiveData]);

  return state;
}

export function buildTickerItems(
  crypto: typeof StaticData.CRYPTO_ASSETS,
  stocks: typeof StaticData.TOP_STOCKS,
  indices: typeof StaticData.GLOBAL_MARKETS
) {
  const items: typeof StaticData.TICKER_ITEMS = [];

  stocks.slice(0, 3).forEach((s) => {
    items.push({
      s: `${s.exch}:${s.sym}`,
      v: s.price.replace(/[^\d.,]/g, ""),
      p: s.pct,
      u: s.up,
    });
  });

  crypto.slice(0, 3).forEach((c) => {
    items.push({
      s: `${c.sym}/USD`,
      v: c.price.replace(/[^\d.,]/g, ""),
      p: c.pct,
      u: c.up,
    });
  });

  indices.slice(0, 3).forEach((idx) => {
    items.push({
      s: idx.exch,
      v: String(idx.val),
      p: (idx.up ? "+" : "") + idx.pct.toFixed(2) + "%",
      u: idx.up,
    });
  });

  while (items.length < 15 && items.length < StaticData.TICKER_ITEMS.length) {
    items.push(StaticData.TICKER_ITEMS[items.length]);
  }

  return items.slice(0, 15);
}

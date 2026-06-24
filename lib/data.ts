export interface Market {
  id: string;
  flag: string;
  exch: string;
  name: string;
  city: string;
  country: string;
  val: number;
  chg: number;
  pct: number;
  vol: string;
  status: "OPEN" | "CLOSED";
  region: "africa" | "americas" | "europe" | "asia";
  up: boolean;
  live?: boolean; // false = no free live feed exists for this exchange; values are reference/static
}

export interface Stock {
  sym: string;
  name: string;
  exch: string;
  flag: string;
  price: string;
  chg: string;
  pct: string;
  up: boolean;
  cap: string;
  vol: string;
  sector: string;
}

export interface CryptoAsset {
  sym: string;
  name: string;
  icon: string;
  price: string;
  pnum: number;
  pct: string;
  up: boolean;
  cap: string;
  vol24: string;
  dom?: string;
}

export interface ForexPair {
  pair: string;
  desc: string;
  bid: string;
  ask: string;
  spread: string;
  chg: string;
  pct: string;
  up: boolean;
  cat: "major" | "african" | "commodity";
}

export interface NewsItem {
  id: string;
  tag: string;
  cat: string;
  region: string;
  src: string;
  time: string;
  read: string;
  featured?: boolean;
  title: string;
  summary: string;
}

export interface Signal {
  sym: string;
  exch: string;
  signal: "BUY" | "SELL" | "HOLD" | "WATCH";
  conf: number;
  reason: string;
  pct: string;
  up: boolean;
}

export interface Company {
  flag: string;
  name: string;
  sym: string;
  sector: string;
  cap: string;
  rev: string;
  pe: string;
  div: string;
  rating: "BUY" | "SELL" | "HOLD";
  score: number;
}

// ─── AFRICAN MARKETS ────────────────────────────────────────────────
export const AFRICAN_MARKETS: Market[] = [
  { id:"NSE",  flag:"KE", exch:"NSE",  name:"Nairobi Securities Exchange",  city:"Nairobi",       country:"Kenya",         val:1842.34,  chg:12.22,  pct:0.67,  vol:"234M",  status:"OPEN",   region:"africa", up:true  },
  { id:"JSE",  flag:"ZA", exch:"JSE",  name:"Johannesburg Stock Exchange",   city:"Johannesburg",  country:"South Africa",  val:78432.50, chg:332.50, pct:0.43,  vol:"1.2B",  status:"OPEN",   region:"africa", up:true  },
  { id:"EGX",  flag:"EG", exch:"EGX",  name:"Egyptian Exchange",             city:"Cairo",         country:"Egypt",         val:24817.60, chg:167.60, pct:0.68,  vol:"345M",  status:"OPEN",   region:"africa", up:true  },
  { id:"NGX",  flag:"NG", exch:"NGX",  name:"Nigerian Exchange Group",       city:"Lagos",         country:"Nigeria",       val:97234.80, chg:435.80, pct:0.45,  vol:"890M",  status:"OPEN",   region:"africa", up:true, live:false  },
  { id:"GSE",  flag:"GH", exch:"GSE",  name:"Ghana Stock Exchange",          city:"Accra",         country:"Ghana",         val:3204.18,  chg:-6.82,  pct:-0.21, vol:"12M",   status:"OPEN",   region:"africa", up:false, live:false },
  { id:"BRVM", flag:"CI", exch:"BRVM", name:"Bourse Régionale des Valeurs",  city:"Abidjan",       country:"Côte d'Ivoire", val:285.42,   chg:1.12,   pct:0.39,  vol:"4M",    status:"OPEN",   region:"africa", up:true, live:false  },
  { id:"BVC",  flag:"MA", exch:"BVC",  name:"Bourse de Casablanca",          city:"Casablanca",    country:"Morocco",       val:13418.70, chg:-45.30, pct:-0.34, vol:"78M",   status:"OPEN",   region:"africa", up:false, live:false },
  { id:"DSE",  flag:"TZ", exch:"DSE",  name:"Dar es Salaam Stock Exchange",  city:"Dar es Salaam", country:"Tanzania",      val:2148.70,  chg:18.40,  pct:0.86,  vol:"8M",    status:"OPEN",   region:"africa", up:true, live:false  },
  { id:"USE",  flag:"UG", exch:"USE",  name:"Uganda Securities Exchange",    city:"Kampala",       country:"Uganda",        val:3820.10,  chg:24.60,  pct:0.65,  vol:"6M",    status:"OPEN",   region:"africa", up:true, live:false  },
  { id:"ZSE",  flag:"ZW", exch:"ZSE",  name:"Zimbabwe Stock Exchange",       city:"Harare",        country:"Zimbabwe",      val:412820,   chg:2840,   pct:0.69,  vol:"1.2B",  status:"OPEN",   region:"africa", up:true, live:false  },
  { id:"BSE",  flag:"BW", exch:"BSE",  name:"Botswana Stock Exchange",       city:"Gaborone",      country:"Botswana",      val:9840.20,  chg:-34.20, pct:-0.35, vol:"15M",   status:"CLOSED", region:"africa", up:false, live:false },
  { id:"LuSE", flag:"ZM", exch:"LuSE", name:"Lusaka Securities Exchange",    city:"Lusaka",        country:"Zambia",        val:8204.50,  chg:62.10,  pct:0.76,  vol:"9M",    status:"CLOSED", region:"africa", up:true  },
];

export const GLOBAL_MARKETS: Market[] = [
  { id:"SP500",  flag:"US", exch:"NYSE",     name:"S&P 500",        country:"United States", city:"New York",  val:5248.92,  chg:29.40,   pct:0.56,  vol:"4.2B", status:"OPEN",   region:"americas", up:true  },
  { id:"NDX",    flag:"US", exch:"NASDAQ",   name:"NASDAQ 100",     country:"United States", city:"New York",  val:18742.30, chg:148.00,  pct:0.80,  vol:"6.8B", status:"OPEN",   region:"americas", up:true  },
  { id:"DOW",    flag:"US", exch:"NYSE",     name:"Dow Jones",      country:"United States", city:"New York",  val:38904.00, chg:125.08,  pct:0.32,  vol:"3.1B", status:"OPEN",   region:"americas", up:true  },
  { id:"FTSE",   flag:"GB", exch:"LSE",      name:"FTSE 100",       country:"UK",            city:"London",    val:8312.50,  chg:-10.08,  pct:-0.12, vol:"1.4B", status:"OPEN",   region:"europe",   up:false },
  { id:"DAX",    flag:"DE", exch:"XETRA",    name:"DAX 40",         country:"Germany",       city:"Frankfurt", val:18426.10, chg:62.40,   pct:0.34,  vol:"2.1B", status:"OPEN",   region:"europe",   up:true  },
  { id:"CAC",    flag:"FR", exch:"Euronext", name:"CAC 40",         country:"France",        city:"Paris",     val:8105.20,  chg:34.80,   pct:0.43,  vol:"1.8B", status:"OPEN",   region:"europe",   up:true  },
  { id:"SMI",    flag:"CH", exch:"SIX",      name:"Swiss MI",       country:"Switzerland",   city:"Zürich",    val:11824.30, chg:48.20,   pct:0.41,  vol:"0.9B", status:"OPEN",   region:"europe",   up:true  },
  { id:"NKY",    flag:"JP", exch:"TSE",      name:"Nikkei 225",     country:"Japan",         city:"Tokyo",     val:38720.00, chg:-264.00, pct:-0.67, vol:"5.4B", status:"CLOSED", region:"asia",     up:false },
  { id:"SHCOMP", flag:"CN", exch:"SSE",      name:"Shanghai Comp.", country:"China",         city:"Shanghai",  val:3148.90,  chg:7.20,    pct:0.23,  vol:"9.1B", status:"CLOSED", region:"asia",     up:true  },
  { id:"SENSEX", flag:"IN", exch:"BSE",      name:"BSE Sensex",     country:"India",         city:"Mumbai",    val:74205.20, chg:598.60,  pct:0.81,  vol:"4.7B", status:"CLOSED", region:"asia",     up:true  },
  { id:"HSI",    flag:"HK", exch:"HKEX",     name:"Hang Seng",      country:"Hong Kong",     city:"Hong Kong", val:18314.50, chg:-88.40,  pct:-0.48, vol:"3.2B", status:"CLOSED", region:"asia",     up:false },
];

export const CRYPTO_ASSETS: CryptoAsset[] = [
  { sym:"BTC",  name:"Bitcoin",    icon:"₿",  price:"$67,420", pnum:67420, pct:"+1.86%", up:true,  cap:"$1.32T", vol24:"$42.1B", dom:"52.4%" },
  { sym:"ETH",  name:"Ethereum",   icon:"Ξ",  price:"$3,180",  pnum:3180,  pct:"+2.34%", up:true,  cap:"$382B",  vol24:"$18.4B", dom:"15.1%" },
  { sym:"SOL",  name:"Solana",     icon:"◎",  price:"$186.40", pnum:186.4, pct:"+4.12%", up:true,  cap:"$84B",   vol24:"$8.2B"  },
  { sym:"BNB",  name:"BNB",        icon:"⬡",  price:"$580.20", pnum:580.2, pct:"-0.76%", up:false, cap:"$84B",   vol24:"$6.1B"  },
  { sym:"XRP",  name:"XRP",        icon:"✕",  price:"$0.542",  pnum:0.542, pct:"+1.22%", up:true,  cap:"$59B",   vol24:"$3.8B"  },
  { sym:"AVAX", name:"Avalanche",  icon:"△",  price:"$36.80",  pnum:36.8,  pct:"+3.88%", up:true,  cap:"$15B",   vol24:"$1.2B"  },
  { sym:"ADA",  name:"Cardano",    icon:"◈",  price:"$0.422",  pnum:0.422, pct:"-1.43%", up:false, cap:"$15B",   vol24:"$0.9B"  },
  { sym:"LINK", name:"Chainlink",  icon:"⬡",  price:"$18.40",  pnum:18.4,  pct:"+2.67%", up:true,  cap:"$10B",   vol24:"$0.8B"  },
  { sym:"DOT",  name:"Polkadot",   icon:"●",  price:"$7.82",   pnum:7.82,  pct:"-0.88%", up:false, cap:"$11B",   vol24:"$0.6B"  },
  { sym:"UNI",  name:"Uniswap",    icon:"🦄", price:"$9.84",   pnum:9.84,  pct:"+3.44%", up:true,  cap:"$5.9B",  vol24:"$0.4B"  },
];

export const FOREX_PAIRS: ForexPair[] = [
  { pair:"EUR/USD", desc:"Euro / US Dollar",             bid:"1.0842", ask:"1.0844", spread:"0.0002", chg:"+0.0018", pct:"+0.17%", up:true,  cat:"major"    },
  { pair:"GBP/USD", desc:"British Pound / Dollar",       bid:"1.2678", ask:"1.2680", spread:"0.0002", chg:"-0.0024", pct:"-0.19%", up:false, cat:"major"    },
  { pair:"USD/JPY", desc:"Dollar / Japanese Yen",        bid:"152.48", ask:"152.50", spread:"0.02",   chg:"+0.32",   pct:"+0.21%", up:true,  cat:"major"    },
  { pair:"USD/ZAR", desc:"Dollar / South African Rand",  bid:"18.72",  ask:"18.75",  spread:"0.03",   chg:"-0.12",   pct:"-0.64%", up:false, cat:"african"  },
  { pair:"USD/KES", desc:"Dollar / Kenyan Shilling",     bid:"129.80", ask:"129.90", spread:"0.10",   chg:"+0.20",   pct:"+0.15%", up:true,  cat:"african"  },
  { pair:"USD/NGN", desc:"Dollar / Nigerian Naira",      bid:"1,486",  ask:"1,490",  spread:"4.00",   chg:"+12",     pct:"+0.81%", up:true,  cat:"african"  },
  { pair:"USD/EGP", desc:"Dollar / Egyptian Pound",      bid:"48.60",  ask:"48.62",  spread:"0.02",   chg:"-0.08",   pct:"-0.16%", up:false, cat:"african"  },
  { pair:"USD/GHS", desc:"Dollar / Ghanaian Cedi",       bid:"14.82",  ask:"14.86",  spread:"0.04",   chg:"+0.06",   pct:"+0.40%", up:true,  cat:"african"  },
  { pair:"XAU/USD", desc:"Gold / US Dollar",             bid:"2312.40",ask:"2312.60",spread:"0.20",   chg:"+8.60",   pct:"+0.37%", up:true,  cat:"commodity"},
  { pair:"XAG/USD", desc:"Silver / US Dollar",           bid:"27.18",  ask:"27.20",  spread:"0.02",   chg:"+0.28",   pct:"+1.04%", up:true,  cat:"commodity"},
  { pair:"BRENT",   desc:"Brent Crude Oil (USD/bbl)",    bid:"82.34",  ask:"82.36",  spread:"0.02",   chg:"-0.45",   pct:"-0.54%", up:false, cat:"commodity"},
];

export const TOP_STOCKS: Stock[] = [
  { sym:"SCOM",  name:"Safaricom PLC",          exch:"NSE", flag:"KE", price:"KES 27.45",  chg:"+1.23",  pct:"+4.69%", up:true,  cap:"KES 1.1T", vol:"124M",  sector:"Telecoms"   },
  { sym:"NPN",   name:"Naspers Limited",         exch:"JSE", flag:"ZA", price:"ZAR 3,142",  chg:"-18.50", pct:"-0.58%", up:false, cap:"ZAR 1.4T", vol:"2.1M",  sector:"Technology" },
  { sym:"MTN",   name:"MTN Group Limited",       exch:"JSE", flag:"ZA", price:"ZAR 128.40", chg:"+2.10",  pct:"+1.66%", up:true,  cap:"ZAR 238B", vol:"12.4M", sector:"Telecoms"   },
  { sym:"KCB",   name:"KCB Group PLC",           exch:"NSE", flag:"KE", price:"KES 42.80",  chg:"+0.80",  pct:"+1.90%", up:true,  cap:"KES 137B", vol:"18.2M", sector:"Banking"    },
  { sym:"GTCO",  name:"Guaranty Trust Holding",  exch:"NGX", flag:"NG", price:"₦45.80",     chg:"-0.56",  pct:"-1.21%", up:false, cap:"₦1.35T",   vol:"89M",   sector:"Banking"    },
  { sym:"COMI",  name:"Commercial Intl Bank",    exch:"EGX", flag:"EG", price:"EGP 68.32",  chg:"+0.87",  pct:"+1.29%", up:true,  cap:"EGP 89B",  vol:"6.4M",  sector:"Banking"    },
  { sym:"AGL",   name:"Anglo American PLC",      exch:"JSE", flag:"ZA", price:"ZAR 452.30", chg:"-3.20",  pct:"-0.70%", up:false, cap:"ZAR 586B", vol:"8.8M",  sector:"Mining"     },
  { sym:"EABL",  name:"East African Breweries",  exch:"NSE", flag:"KE", price:"KES 168",    chg:"+3.00",  pct:"+1.82%", up:true,  cap:"KES 133B", vol:"4.2M",  sector:"Consumer"   },
];

export const AI_SIGNALS: Signal[] = [
  { sym:"SCOM", exch:"NSE", signal:"BUY",   conf:87, reason:"RSI breakout + strong volume surge",       pct:"+4.69%", up:true  },
  { sym:"KCB",  exch:"NSE", signal:"BUY",   conf:81, reason:"Earnings beat + dividend yield 6.2%",      pct:"+1.90%", up:true  },
  { sym:"MTN",  exch:"JSE", signal:"BUY",   conf:74, reason:"Support bounce + positive momentum",       pct:"+1.66%", up:true  },
  { sym:"COMI", exch:"EGX", signal:"HOLD",  conf:61, reason:"Consolidation phase near all-time high",   pct:"+1.29%", up:true  },
  { sym:"AGL",  exch:"JSE", signal:"SELL",  conf:69, reason:"Overhead resistance + sector weakness",    pct:"-0.70%", up:false },
  { sym:"GTCO", exch:"NGX", signal:"WATCH", conf:55, reason:"Pending CBN rate decision impact",         pct:"-1.21%", up:false },
];

export const NEWS_ITEMS: NewsItem[] = [
  { id:"1", tag:"NSE",    cat:"Markets",         region:"East Africa",    src:"Royallio Intelligence", time:"2h ago",  read:"4 min", featured:true,
    title:"NSE Records Strongest Quarter in Five Years as Foreign Inflows Surge",
    summary:"The Nairobi Securities Exchange posted its best quarterly performance since 2019, driven by a 340% increase in foreign institutional investor inflows and strong earnings from Safaricom and KCB Group." },
  { id:"2", tag:"AfCFTA", cat:"Economy",          region:"Pan-Africa",     src:"Royallio Analysis",     time:"3h ago",  read:"6 min",
    title:"African Free Trade Area Boosts Cross-Border Investment 28%",
    summary:"New data from the AU Commission shows intra-African investment volumes have grown 28% since AfCFTA implementation, with financial services and technology leading growth." },
  { id:"3", tag:"JSE",    cat:"Markets",          region:"Southern Africa", src:"JSE Data",             time:"4h ago",  read:"3 min",
    title:"JSE Tech Sector Outperforms Global Peers for Third Consecutive Month",
    summary:"South African technology stocks have beaten MSCI World Tech by 4.2 percentage points over three months, with Naspers subsidiaries leading gains." },
  { id:"4", tag:"NGX",    cat:"Monetary Policy",  region:"West Africa",    src:"CBN/Royallio",          time:"5h ago",  read:"5 min",
    title:"Nigeria's CBN Cuts Rates 50bps — Naira Stabilises Near 1,480/USD",
    summary:"The Central Bank of Nigeria delivered its first rate cut in two years, citing moderating inflation. The naira strengthened 0.8% in immediate aftermath." },
  { id:"5", tag:"EGX",    cat:"Markets",          region:"North Africa",   src:"EGX/Bloomberg",         time:"6h ago",  read:"4 min",
    title:"Egypt's EGX 30 Hits 18-Month High on Tourism Revenue Beat",
    summary:"Strong tourism receipts of $4.2bn in Q1 beat expectations by 18%, lifting sentiment across Egyptian equities with real estate leading." },
  { id:"6", tag:"Fintech",cat:"Fintech",          region:"East Africa",    src:"Safaricom PLC",         time:"8h ago",  read:"5 min",
    title:"M-Pesa Surpasses $300Bn Annual Transaction Volume — Fintech Milestone",
    summary:"Safaricom's M-Pesa platform processed over $300bn in annual transactions for the first time, cementing Africa's largest mobile money ecosystem." },
  { id:"7", tag:"Gold",   cat:"Commodities",      region:"Global",         src:"LBMA/Royallio",         time:"12h ago", read:"3 min",
    title:"Gold Breaks $2,300 as Central Banks Add Record Reserves",
    summary:"Spot gold breached $2,300/oz as central banks globally continue record-pace reserve accumulation, with South African miners among primary beneficiaries." },
  { id:"8", tag:"ESX",    cat:"Markets",          region:"East Africa",    src:"ESX/Reuters",           time:"1d ago",  read:"6 min",
    title:"Ethiopia Launches First Stock Exchange — ESX Opens to Foreign Investors",
    summary:"The Ethiopian Securities Exchange officially opened to foreign investors, listing 14 companies in its inaugural session with $2.4bn in market capitalisation." },
];

export const COMPANIES: Company[] = [
  { flag:"KE", name:"Safaricom PLC",           sym:"NSE:SCOM", sector:"Telecoms",   cap:"KES 1.1T", rev:"KES 315B", pe:"14.2", div:"5.8%", rating:"BUY",  score:87 },
  { flag:"ZA", name:"Naspers Limited",          sym:"JSE:NPN",  sector:"Technology", cap:"ZAR 1.4T", rev:"ZAR 892B", pe:"22.8", div:"0.0%", rating:"HOLD", score:62 },
  { flag:"NG", name:"Guaranty Trust Holding",   sym:"NGX:GTCO", sector:"Banking",    cap:"₦1.35T",   rev:"₦624B",    pe:"8.4",  div:"6.2%", rating:"HOLD", score:55 },
  { flag:"EG", name:"Comm. Intl Bank Egypt",    sym:"EGX:COMI", sector:"Banking",    cap:"EGP 89B",  rev:"EGP 48B",  pe:"11.6", div:"4.1%", rating:"BUY",  score:74 },
  { flag:"ZA", name:"MTN Group Limited",        sym:"JSE:MTN",  sector:"Telecoms",   cap:"ZAR 238B", rev:"ZAR 842B", pe:"12.3", div:"4.8%", rating:"BUY",  score:81 },
  { flag:"KE", name:"KCB Group PLC",            sym:"NSE:KCB",  sector:"Banking",    cap:"KES 137B", rev:"KES 128B", pe:"6.8",  div:"6.4%", rating:"BUY",  score:82 },
  { flag:"ZA", name:"Anglo American PLC",       sym:"JSE:AGL",  sector:"Mining",     cap:"ZAR 586B", rev:"ZAR 621B", pe:"9.4",  div:"3.2%", rating:"SELL", score:41 },
  { flag:"KE", name:"East African Breweries",   sym:"NSE:EABL", sector:"Consumer",   cap:"KES 133B", rev:"KES 98B",  pe:"18.2", div:"3.6%", rating:"BUY",  score:76 },
];

export const SECTORS = [
  { name:"Technology",  pct:+4.12, icon:"💻", count:142 },
  { name:"Telecoms",    pct:+2.34, icon:"📡", count:38  },
  { name:"Banking",     pct:+1.12, icon:"🏦", count:187 },
  { name:"Agriculture", pct:+3.21, icon:"🌾", count:64  },
  { name:"Mining",      pct:+1.67, icon:"⛏",  count:92  },
  { name:"Real Estate", pct:+0.45, icon:"🏗",  count:78  },
  { name:"Industrial",  pct:+0.89, icon:"🏭", count:115 },
  { name:"Healthcare",  pct:-0.34, icon:"💊", count:54  },
  { name:"Consumer",    pct:-1.23, icon:"🛒", count:96  },
  { name:"Energy",      pct:-0.87, icon:"⛽", count:71  },
];

export const TICKER_ITEMS = [
  { s:"NSE:SCOM",  v:"27.45",   p:"+4.69%", u:true  },
  { s:"JSE:NPN",   v:"3,142",   p:"-0.58%", u:false },
  { s:"BTC/USD",   v:"67,420",  p:"+1.86%", u:true  },
  { s:"XAU/USD",   v:"2,312",   p:"+0.37%", u:true  },
  { s:"NGX:GTCO",  v:"45.80",   p:"-1.21%", u:false },
  { s:"EGX:COMI",  v:"68.32",   p:"+1.29%", u:true  },
  { s:"NASDAQ",    v:"18,742",  p:"+0.80%", u:true  },
  { s:"USD/KES",   v:"129.80",  p:"+0.15%", u:true  },
  { s:"BRENT",     v:"82.34",   p:"-0.54%", u:false },
  { s:"ETH/USD",   v:"3,180",   p:"+2.34%", u:true  },
  { s:"JSE:MTN",   v:"128.40",  p:"+1.66%", u:true  },
  { s:"FTSE 100",  v:"8,312",   p:"-0.12%", u:false },
  { s:"NSE:KCB",   v:"42.80",   p:"+1.90%", u:true  },
  { s:"DAX 40",    v:"18,426",  p:"+0.34%", u:true  },
  { s:"USD/NGN",   v:"1,487",   p:"+0.81%", u:true  },
];

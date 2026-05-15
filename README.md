# Royallio — Africa's Financial Intelligence Platform

Bloomberg-grade financial intelligence built for Africa and the world.

**Stack:** Next.js 14 · React 18 · TypeScript · Tailwind CSS  
**Address:** Bahnhofstrasse 10, 8001 Zürich, Switzerland

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, live markets, features, signals, news, CTA |
| `/markets` | Markets — Africa, Global, Crypto, Forex, Sectors, Heatmap |
| `/intelligence` | AI Signals, Screener, Portfolio, Research, Plans |
| `/news` | News feed with filters, sidebar, AI brief |
| `/business` | Companies, Earnings, M&A, Economy |

---

## Local Development

```bash
npm install
npm run dev
# Open http://localhost:3000
```

---

## Deploy to Vercel

1. Push this entire folder to a GitHub repo
2. Go to [vercel.com/new](https://vercel.com/new) → Import repo
3. Vercel auto-detects Next.js — **no manual settings needed**
4. Click Deploy

That's it. Vercel handles everything.

---

## Project Structure

```
royallio/
├── app/
│   ├── layout.tsx          # Root layout (Nav + Footer wrap all pages)
│   ├── globals.css         # Design system, tokens, animations
│   ├── page.tsx            # Home page
│   ├── markets/
│   │   └── page.tsx        # Markets page (client)
│   ├── intelligence/
│   │   └── page.tsx        # Intelligence page (client)
│   ├── news/
│   │   └── page.tsx        # News page (client)
│   └── business/
│       └── page.tsx        # Business page (client)
├── components/
│   ├── layout/
│   │   ├── Nav.tsx         # Navigation + Ticker + Mobile menu + Search
│   │   └── Footer.tsx      # Full footer with newsletter, markets strip
│   └── ui/
│       ├── Logo.tsx        # Logo mark + wordmark
│       ├── Ticker.tsx      # Live market ticker bar
│       ├── LivePanel.tsx   # Real-time market panel (2.8s updates)
│       ├── Sparkline.tsx   # SVG sparkline charts
│       └── Reveal.tsx      # Scroll-triggered reveal animation
├── lib/
│   └── data.ts             # All market data, types, constants
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.ts
└── vercel.json
```

---

## Design System

**Colors**
- `--ink` `#04080F` — deepest background
- `--jade` `#00D4AA` — primary accent (electric jade)
- `--bone` `#EDE8DC` — primary text
- `--crimson` `#FF4757` — negative / sell
- `--amber` `#FFB347` — warning / hold

**Typography** (minimum weight 400)
- Display: Space Grotesk 400–700
- Body: DM Sans 400–700
- Mono: JetBrains Mono 400–600

---

© 2025 Royallio AG. All rights reserved.

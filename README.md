# NeuraFlow — AI Data Automation Platform

**Frontend Battle 3.0 · IIT Bhubaneswar · 26 June 2026**

## Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** with custom palette
- **TypeScript**
- **next/font/google** — JetBrains Mono + Inter

## Quick start

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Project structure

```
neuraflow/
├── app/
│   ├── globals.css          # Animation tokens, bento grid, accordion transitions
│   ├── layout.tsx           # Fonts, Metadata API, SEO
│   └── page.tsx             # Section composition
├── src/
│   ├── components/
│   │   ├── icons/index.tsx  # All SVG icons as React components
│   │   ├── Navbar.tsx       # Sticky nav + mobile drawer
│   │   ├── HeroSection.tsx  # Staggered entry, stat pills
│   │   ├── BentoAccordion.tsx # FEATURE 2: bento ↔ accordion with context transfer
│   │   ├── PricingSection.tsx # FEATURE 1: isolated currency/billing refs
│   │   ├── SocialProof.tsx  # 3 testimonial cards
│   │   └── Footer.tsx       # 4-column link footer
│   └── data/
│       └── pricing.ts       # PRICING_MATRIX, TARIFFS, Currency types
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## Feature highlights

### Feature 1 — State-Isolated Currency + Billing Switcher (`PricingSection.tsx`)
- `currencyRef` + `isAnnualRef` — `useRef`, never `useState` for toggle/dropdown
- One `ref` per price span: `starterPriceRef`, `proPriceRef`, `enterprisePriceRef`
- `updatePrices()` computes `Math.round(base_usd × TARIFF × discount)` and writes to `ref.current.innerText`
- **ISOLATION: direct DOM text node mutation, no state lift**
- Pro card: forsythia bg, ChartPieIcon, "Most Popular" badge
- "Save 20%" forsythia badge on annual toggle

### Feature 2 — Bento-to-Accordion + Context Transfer (`BentoAccordion.tsx`)
- Desktop (≥768px): 4-column bento grid with prescribed CSS spans
- Mobile (<768px): animated accordion, chevron rotates 180°, panel max-height transition
- `activeIndexRef` persists active index across layout switches
- `ResizeObserver` on section, 50ms debounce, syncs context on breakpoint crossing
- Zero external libraries — CSS transitions only

## Color palette

| Token      | Hex       | Usage                      |
|------------|-----------|----------------------------|
| arctic     | `#F1F6F4` | Page canvas                |
| mint       | `#D9E8E2` | Card surfaces              |
| forsythia  | `#FFC801` | Primary CTA, highlights    |
| saffron    | `#FF9932` | Secondary accent, hover    |
| nocturnal  | `#114C5A` | Dark primary text, footer  |
| noir       | `#172B36` | Hero bg, pricing bg        |

## Animation system

All timing defined as CSS custom properties in `globals.css`:

```css
--dur-micro:      150ms;   /* hover micro-interactions */
--dur-micro-max:  200ms;   /* chevron rotate */
--dur-layout:     300ms;   /* accordion panel */
--dur-layout-max: 400ms;   /* hero entry */
```

Hero stagger: 8 children × 80ms delay = 560ms max, capped at 400ms per spec.
`will-change: transform` on all animated elements. No layout-property animations.

## Disqualification guards ✓

- ✅ No `framer-motion` / `@radix-ui` / `shadcn` / `headlessui`
- ✅ No hardcoded price strings in JSX (all computed from `PRICING_MATRIX`)
- ✅ No `useState` for currency/billing in parent component

# TON ARBITRAGE SIMULATOR - Master Spec

## Product Name
**TON Arb Simulator**

## One-Liner
"See exactly how much you'd make or lose on tsTON arbitrage - live prices, real fees, honest math."

---

## What This Is

An arbitrage simulation tool that:
1. Fetches tsTON prices from 3 sources in real time
2. Identifies all 4 locked arbitrage paths
3. Calculates true profit after fees, slippage, and gas
4. Shows users why most arbitrage fails
5. Lets users execute if the opportunity is real

---

## Locked Arbitrage Logic

### Price Sources

```text
SOURCE 1: TONSTAKERS (Protocol)
├── What: The protocol exchange rate
├── How to get: tonstakers-sdk
├── This is the benchmark price

SOURCE 2: STON.fi (DEX)
├── What: Market price on STON.fi
├── How to get: @ston-fi/sdk or API
├── Can be above or below protocol

SOURCE 3: DEDUST (DEX)
├── What: Market price on DeDust
├── How to get: @dedust/sdk or API
├── Can be above or below protocol
```

### Arbitrage Paths

```text
PATH 1: STON.fi -> DeDust
├── Buy tsTON on STON.fi
├── Sell tsTON on DeDust
├── Time: Instant

PATH 2: DeDust -> STON.fi
├── Buy tsTON on DeDust
├── Sell tsTON on STON.fi
├── Time: Instant

PATH 3: STON.fi -> Tonstakers
├── Buy tsTON on STON.fi
├── Unstake via Tonstakers (Best Rate)
├── Time: 18-27 hours

PATH 4: Tonstakers -> STON.fi
├── Mint tsTON via Tonstakers
├── Sell on STON.fi
├── Time: Instant
```

### Profit Calculation

```text
GROSS PROFIT = (Sell Price - Buy Price) x Amount

COSTS:
├── Buy-side fee
├── Sell-side fee
├── Buy-side slippage
├── Sell-side slippage
├── Gas for buy transaction
├── Gas for sell transaction

NET PROFIT = GROSS PROFIT - ALL COSTS

VERDICT:
├── NET > 0 -> PROFITABLE
├── NET <= 0 -> NOT PROFITABLE
├── Delayed unstake path -> REQUIRES WAIT
```

---

## Technical Architecture

### Tech Stack

```text
Framework:      Next.js 14 (App Router)
Language:       TypeScript
Styling:        Tailwind CSS
Wallet:         TON Connect (@tonconnect/ui-react)
Data:
├── tonstakers-sdk
├── @ston-fi/sdk
├── @dedust/sdk
├── @ton/ton
├── @ton/core
Deploy:         Vercel
```

### Dependencies

```json
{
  "dependencies": {
    "next": "14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "tonstakers-sdk": "latest",
    "@ston-fi/sdk": "latest",
    "@dedust/sdk": "latest",
    "@ton/ton": "latest",
    "@ton/core": "latest",
    "@tonconnect/ui-react": "latest",
    "lucide-react": "^0.400.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/react": "^18.3.0",
    "typescript": "^5.4.0",
    "tailwindcss": "^3.4.0"
  }
}
```

### Folder Structure

```text
ton-arb-simulator/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Header.tsx
│   ├── PriceGrid.tsx
│   ├── PriceCard.tsx
│   ├── ArbitragePanel.tsx
│   ├── OpportunityCard.tsx
│   ├── CostBreakdown.tsx
│   └── StatusBadge.tsx
├── lib/
│   ├── prices/
│   │   ├── tonstakers.ts
│   │   ├── stonfi.ts
│   │   └── dedust.ts
│   ├── arbitrage.ts
│   ├── constants.ts
│   └── types.ts
├── hooks/
│   ├── usePrices.ts
│   └── useArbitrage.ts
└── public/
```

---

## Design System

### Philosophy

```text
VIBE: Professional trading terminal
NOT: Playful crypto app
NOT: Vibe-coded gradient mess
```

### Colors

```css
/* Backgrounds */
--bg-base: #09090B;
--bg-surface: #18181B;
--bg-elevated: #27272A;

/* Borders */
--border-subtle: #27272A;
--border-default: #3F3F46;

/* Text */
--text-primary: #FAFAFA;
--text-secondary: #A1A1AA;
--text-tertiary: #71717A;

/* Semantic */
--positive: #22C55E;
--negative: #EF4444;
--warning: #F59E0B;
--info: #0EA5E9;

/* Brand */
--tonstakers: #6366F1;
--stonfi: #22D3EE;
--dedust: #F97316;
```

### Typography

```css
font-family: "Inter", system-ui, sans-serif;
font-variant-numeric: tabular-nums;
```

### Spacing

```css
--radius-sm: 6px;
--radius-md: 8px;
--radius-lg: 12px;
```

### UI Rules

```text
1. Background must be #09090B
2. Cards must have 1px borders
3. Numbers must use tabular-nums
4. Profitable = green badge and green text
5. Not Profitable = red badge and muted card
6. Requires Wait = amber badge
7. No gradients on backgrounds
8. No animations longer than 200ms
9. No glassmorphism
10. No emojis in UI except badge icons
```

---

## Component Specs

### PriceCard

```text
- Shows source logo and name
- Shows rate: "1 tsTON = X.XXXX TON"
- Shows percent diff from protocol for DEX sources
- Shows liquidity if available
- Border color matches source brand
```

### OpportunityCard

```text
- Status badge in the top-left
- Path name such as "STON.fi -> DeDust"
- Buy price, sell price, and spread
- Expandable cost breakdown
- Net profit shown at the bottom
- Execute button only if profitable
```

### CostBreakdown

```text
- Gross Profit
- Buy fee
- Sell fee
- Slippage
- Gas
- Net Profit
```

### StatusBadge

```text
PROFITABLE:     Green background, white text
NOT PROFITABLE: Red background, white text
REQUIRES WAIT:  Amber background, black text
```

---

## UI Layout

### Desktop Layout

```text
HEADER
LIVE PRICES
ARBITRAGE OPPORTUNITIES
FOOTER
```

### Price Card Content

```text
TONSTAKERS
1 tsTON = 1.0780 TON
BENCHMARK

STON.fi
1 tsTON = X.XXXX TON
% diff vs protocol

DEDUST
1 tsTON = X.XXXX TON
% diff vs protocol
```

---

## Build Order

```text
1. Data layer
2. Price cards
3. Arbitrage calculations
4. Opportunity cards
5. Cost breakdown
6. Status badges
7. Amount input
8. Execute button if time allows
9. Deploy to Vercel
```

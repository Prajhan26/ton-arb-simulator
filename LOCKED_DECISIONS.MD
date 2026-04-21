# LOCKED DECISIONS — TON Arb Simulator

> ⚠️ DO NOT CHANGE anything in this file during the build.
> These decisions are FINAL for this hackathon.

---

## 1. PRODUCT SCOPE

### Must Have (Non-Negotiable)
```
[x] Fetch tsTON price from Tonstakers (protocol rate)
[x] Fetch tsTON price from STON.fi (market rate)
[x] Fetch tsTON price from DeDust (market rate)
[x] Calculate 4 arbitrage paths
[x] Show cost breakdown (fees, slippage, gas)
[x] Show NET profit/loss for each path
[x] Badge: PROFITABLE / NOT PROFITABLE / REQUIRES WAIT
[x] Professional UI (not vibe-coded)
[x] Real-time updates
[x] Deploy to Vercel
```

### Nice To Have (If Time)
```
[ ] Execute button (wallet integration)
[ ] Amount input to simulate different sizes
[ ] Refresh rate control
```

### Will NOT Build
```
[x] Historical charts
[x] Price alerts
[x] Multi-token support
[x] Bot trading
[x] User accounts
[x] Database
```

---

## 2. ARBITRAGE PATHS (LOCKED)

```
PATH 1: STON.fi → DeDust (Cross-DEX)
├── Buy tsTON on STON.fi
├── Sell tsTON on DeDust
├── Time: Instant

PATH 2: DeDust → STON.fi (Cross-DEX)
├── Buy tsTON on DeDust
├── Sell tsTON on STON.fi
├── Time: Instant

PATH 3: STON.fi → Tonstakers (DEX to Protocol)
├── Buy tsTON on STON.fi
├── Unstake via Tonstakers (Best Rate)
├── Time: 18-27 hours

PATH 4: Tonstakers → STON.fi (Protocol to DEX)
├── Mint tsTON via Tonstakers
├── Sell on STON.fi
├── Time: Instant
```

---

## 3. FEE ASSUMPTIONS (LOCKED)

```
STON.fi swap fee:     0.3%
DeDust swap fee:      0.3%
Tonstakers mint:      0% (just gas)
Tonstakers unstake:   0% (just gas)
Slippage estimate:    0.4% (conservative)
Gas per transaction:  0.05 TON
```

---

## 4. DESIGN SYSTEM (LOCKED)

### Colors — DO NOT CHANGE
```css
/* Backgrounds */
--bg-base: #09090B;           /* Main background */
--bg-surface: #18181B;        /* Cards */
--bg-elevated: #27272A;       /* Hover states */

/* Borders */
--border-subtle: #27272A;
--border-default: #3F3F46;

/* Text */
--text-primary: #FAFAFA;
--text-secondary: #A1A1AA;
--text-tertiary: #71717A;

/* Semantic */
--positive: #22C55E;          /* Profit */
--negative: #EF4444;          /* Loss */
--warning: #F59E0B;           /* Requires wait */
--info: #0EA5E9;              /* Info */

/* Brand */
--tonstakers: #6366F1;        /* Indigo */
--stonfi: #22D3EE;            /* Cyan */
--dedust: #F97316;            /* Orange */
```

### Typography — DO NOT CHANGE
```css
font-family: 'Inter', system-ui, sans-serif;
font-variant-numeric: tabular-nums;

/* Numbers must be monospace */
/* All price displays use tabular-nums */
```

### Spacing — DO NOT CHANGE
```css
--radius-sm: 6px;
--radius-md: 8px;
--radius-lg: 12px;

/* Cards: 12px radius, 20px padding */
/* Buttons: 8px radius, 12px/20px padding */
```

---

## 5. UI RULES (DO NOT BREAK)

```
1. Background MUST be #09090B (near black)
2. Cards MUST have 1px border (not shadow only)
3. Numbers MUST use tabular-nums
4. Profitable = Green badge + green text
5. Not Profitable = Red badge + muted card
6. Requires Wait = Amber badge
7. No gradients on backgrounds
8. No animations longer than 200ms
9. No glassmorphism
10. No emojis in UI (except badges: ✓ ✗ ⏳)
```

---

## 6. TECH STACK (LOCKED)

```json
{
  "framework": "Next.js 14 (App Router)",
  "language": "TypeScript",
  "styling": "Tailwind CSS",
  "wallet": "@tonconnect/ui-react",
  "data": [
    "tonstakers-sdk",
    "@ston-fi/sdk", 
    "@dedust/sdk",
    "@ton/ton",
    "@ton/core"
  ],
  "deploy": "Vercel"
}
```

### Dependencies — EXACT VERSIONS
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
  }
}
```

---

## 7. FOLDER STRUCTURE (LOCKED)

```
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

## 8. COMPONENT SPECS (LOCKED)

### PriceCard
```
- Shows source logo + name
- Shows rate: "1 tsTON = X.XXXX TON"
- Shows % diff from protocol (if DEX)
- Shows liquidity (if available)
- Border color matches source brand
```

### OpportunityCard
```
- Status badge top-left (PROFITABLE/NOT/WAIT)
- Path name: "STON.fi → DeDust"
- Buy price | Sell price | Spread %
- Cost breakdown expandable
- NET PROFIT large at bottom
- Execute button if profitable
```

### CostBreakdown
```
- Gross Profit
- - Buy fee
- - Sell fee  
- - Slippage
- - Gas
- ─────────────
- = NET PROFIT
```

### StatusBadge
```
PROFITABLE:     Green bg, white text, ✓ icon
NOT PROFITABLE: Red bg, white text, ✗ icon
REQUIRES WAIT:  Amber bg, black text, ⏳ icon
```

---

## 9. CHECKPOINTS (LOCKED NAMES)

```
v0-setup-done           # Project created, deps installed
v0-data-working         # All 3 prices logging to console
v1-prices-displayed     # Price cards on screen
v2-opportunities-shown  # Arb paths calculated and displayed
v3-polished             # Full UI complete
v3-deployed             # Live on Vercel
v3-submitted            # Video + submission done
```

Git commands:
```bash
git add . && git commit -m "checkpoint: v0-setup-done"
git tag v0-setup-done
git push origin main --tags
```

---

## 10. API ENDPOINTS (LOCKED)

```
TONSTAKERS:
├── SDK: tonstakers-sdk
├── Methods: getRates(), getInstantLiquidity()

STON.fi:
├── API: https://api.ston.fi/v1
├── Endpoints: /pools, /swap/simulate

DEDUST:
├── SDK: @dedust/sdk
├── Factory: MAINNET_FACTORY_ADDR
├── Methods: getPool(), getEstimatedSwapOut()
```

---

## 11. TOKEN ADDRESSES (LOCKED)

```
TON (native):
EQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAM9c

tsTON (Tonstakers):
EQC98_qAmNEptUtPc7W6xdHh_ZHrBUFpw5Ft_IzNU20QAJav
```

---

## 12. DECISIONS LOG

| Decision | Chosen | Rejected | Reason |
|----------|--------|----------|--------|
| Theme | Dark only | Light mode | Faster, trading terminal vibe |
| Wallet | TON Connect | Privy | Native TON, expected by judges |
| Routing | Single page | Multi-page | Speed, simplicity |
| Execute | If time | Required | Core is simulation, execute is bonus |
| Charts | No | Yes | Out of scope, time constraint |

---

## SIGN-OFF

```
These decisions are LOCKED for the hackathon build.
Do not modify without team consensus.

Date: _______________
Team: _______________
```
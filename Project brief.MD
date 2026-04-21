# PROJECT BRIEF - TON Arb Simulator

## Product Name
**TON Arb Simulator**

## One-Liner
"See exactly how much you'd make or lose on tsTON arbitrage - live prices, real fees, honest math."

---

## Target User

```text
PRIMARY:
├── TON DeFi users curious about arbitrage
├── Traders looking for opportunities
├── Anyone who has heard "arb is free money" and wants the truth

SECONDARY:
├── Developers learning TON DeFi
├── Hackathon judges evaluating integrations
```

---

## Core Problem

```text
THE MYTH:
"Arbitrage is free money. Just buy low, sell high."

THE REALITY:
├── Fees eat into profit
├── Slippage reduces returns
├── Gas costs add up
├── Time delays create risk
├── Most opportunities are actually losses

No tool shows this clearly on TON.
```

---

## What This Product Does

```text
1. Scans 3 price sources in real time
   ├── Tonstakers protocol rate
   ├── STON.fi market rate
   └── DeDust market rate

2. Calculates all 4 locked arbitrage paths
   ├── STON.fi -> DeDust
   ├── DeDust -> STON.fi
   ├── STON.fi -> Tonstakers
   └── Tonstakers -> STON.fi

3. Shows true profit or loss
   ├── Gross profit
   ├── Fees
   ├── Slippage
   ├── Gas
   └── Net profit

4. Labels each path clearly
   ├── PROFITABLE
   ├── NOT PROFITABLE
   └── REQUIRES WAIT

5. Allows execution only if the opportunity is real
```

---

## Core Demo Flow

```text
STEP 1: User opens app
        Sees 3 price cards with live rates

STEP 2: User sees arbitrage opportunities
        4 paths are calculated automatically

STEP 3: User sees the cost breakdown
        Fees, slippage, and gas are visible

STEP 4: User sees the verdict
        Green, red, or amber badge

STEP 5: User can execute
        One click if wallet is connected
```

---

## What We Will Not Build

```text
Historical price charts
Price alerts or notifications
Multi-token support
Bot trading
User accounts
Database or storage
Portfolio tracking
Complex DeFi strategies
Mobile app
```

---

## Tech Stack

```text
Framework:      Next.js 14 (App Router)
Language:       TypeScript
Styling:        Tailwind CSS
Wallet:         TON Connect (@tonconnect/ui-react)
Data Sources:
├── tonstakers-sdk
├── @ston-fi/sdk
├── @dedust/sdk
├── @ton/ton
├── @ton/core
Deploy:         Vercel
```

---

## Submission Requirements

```text
REQUIRED:
├── Live URL on Vercel
├── Public GitHub repo
├── Demo video (60-90 seconds)

INTEGRATIONS:
├── STON.fi SDK/API
├── Tonstakers SDK
├── DeDust SDK
```

---

## 4-Hour Timeline

```text
HOUR 1: Data Layer
├── Setup project
├── Integrate 3 price sources
├── Verify data in console

HOUR 2: UI + Arbitrage Logic
├── Price cards
├── Arbitrage calculations
├── Display opportunities

HOUR 3: Polish + Optional Execute
├── Opportunity cards
├── Cost breakdown
├── Execute button if time allows

HOUR 4: Deploy + Demo
├── Final polish
├── Deploy to Vercel
├── Record video
├── Submit
```

---

## Success Criteria

```text
MUST SHIP:
├── 3 price sources live
├── 4 arbitrage paths calculated
├── Cost breakdown visible
├── Profitable / Not Profitable / Requires Wait badges
├── Professional UI
├── Deployed on Vercel
├── Video recorded
├── Submitted

BONUS:
├── Execute button works
├── Wallet connection
├── Amount input
```

---

## Why The Judge Will Like This

```text
1. Uses both required integrations
   ├── STON.fi
   └── Tonstakers

2. Educational
   ├── Shows reality of arbitrage
   └── Most opportunities lose money

3. Unique
   ├── Compares all paths
   └── Shows true costs

4. Professional
   ├── Clean UI
   └── Real data, real math

5. Honest
   ├── Doesn't oversell
   └── Shows the truth
```

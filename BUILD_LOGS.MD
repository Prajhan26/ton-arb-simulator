# BUILD LOG - TON Arb Simulator

> Update this file as you build. Keep every checkpoint aligned to the locked decisions.

---

## PROJECT INFO

```text
Project:        TON Arb Simulator
Hackathon:      TON Hackathon (Antelegram)
Team:           _______________
Start Time:     _______________
Deadline:       _______________
Total Hours:    4 hours
```

---

## QUICK LINKS

```text
Local Dev:      http://localhost:3000
GitHub Repo:    _______________
Vercel Preview: _______________
Vercel Prod:    _______________
```

---

## HOUR 1: DATA LAYER (00:00 - 01:00)

### v0-setup-done

**Started:** _______________
**Completed:** _______________

**Checklist:**
```text
[ ] Next.js 14 app created with TypeScript and Tailwind
[ ] Base app runs locally
[ ] Dependencies installed: tonstakers-sdk, @ston-fi/sdk, @dedust/sdk, @ton/ton, @ton/core, @tonconnect/ui-react, lucide-react
[ ] Git initialized
[ ] First checkpoint tagged
```

**Notes:**
- 

---

### v0-data-working

**Started:** _______________
**Completed:** _______________

**Checklist:**
```text
[ ] lib/prices/tonstakers.ts created
[ ] lib/prices/stonfi.ts created
[ ] lib/prices/dedust.ts created
[ ] Tonstakers rate returns successfully
[ ] STON.fi rate returns successfully
[ ] DeDust rate returns successfully
```

**API Responses:**
```text
Tonstakers rate: _______________
STON.fi rate:    _______________
DeDust rate:     _______________
```

**Bugs:**
- 

**Notes:**
- 

---

## HOUR 2: UI + ARBITRAGE LOGIC (01:00 - 02:00)

### v1-prices-displayed

**Started:** _______________
**Completed:** _______________

**Checklist:**
```text
[ ] Header component done
[ ] PriceCard component done
[ ] PriceGrid with 3 cards done
[ ] Live protocol and DEX rates visible
[ ] Percent difference from protocol visible
[ ] Real-time refresh working
```

**Screenshot:** __________________________

**Bugs:**
- 

**Notes:**
- 

---

### v2-opportunities-shown

**Started:** _______________
**Completed:** _______________

**Checklist:**
```text
[ ] lib/arbitrage.ts created
[ ] All 4 arbitrage paths calculated
[ ] OpportunityCard component done
[ ] CostBreakdown component done
[ ] StatusBadge component done
[ ] PROFITABLE badge shown
[ ] NOT PROFITABLE badge shown
[ ] REQUIRES WAIT badge shown
[ ] Cost breakdown is accurate
```

**Test Cases:**
| Path | Spread | Net Profit | Badge | Pass? |
|------|--------|------------|-------|-------|
| STON.fi -> DeDust | | | | |
| DeDust -> STON.fi | | | | |
| STON.fi -> Tonstakers | | | | |
| Tonstakers -> STON.fi | | | | |

**Bugs:**
- 

**Notes:**
- 

---

## HOUR 3: POLISH + OPTIONAL EXECUTION (02:00 - 03:00)

### v3-polished

**Started:** _______________
**Completed:** _______________

**Checklist:**
```text
[ ] Amount input working
[ ] Amount changes all calculations
[ ] Loading states smooth
[ ] Error states handled
[ ] Mobile responsive
[ ] No console errors
[ ] No TypeScript errors
```

**Mobile Test:**
```text
[ ] iPhone SE (375px)
[ ] iPhone 14 (390px)
[ ] Desktop (1200px)
```

**Bugs:**
- 

**Notes:**
- 

---

### Execute Button

**Completed:** [ ] Yes  [ ] No

**If Yes:**
```text
[ ] TON Connect integrated
[ ] Wallet connection works
[ ] Execute button appears for profitable paths
[ ] Transaction send flow works
```

**Notes:**
- 

---

## HOUR 4: DEPLOY + DEMO (03:00 - 04:00)

### v4-deployed

**Started:** _______________
**Completed:** _______________

**Checklist:**
```text
[ ] Final polish complete
[ ] Deployed to Vercel
[ ] Preview verified
[ ] Demo video recorded
[ ] Submission ready
```

**Links:**
```text
Vercel Preview: _______________
Vercel Prod:    _______________
Demo Video:     _______________
```

**Bugs:**
- 

**Notes:**
- 

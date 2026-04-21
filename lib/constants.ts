import type { PriceSnapshot } from "@/lib/types";

export const DEFAULT_AMOUNT = 100;
export const REFRESH_INTERVAL_MS = 10_000;
export const GAS_PER_TX = 0.05;
export const SWAP_FEE_RATE = 0.003;
export const SLIPPAGE_RATE = 0.004;

export const BASE_SNAPSHOT: PriceSnapshot = {
  tonstakers: {
    id: "tonstakers",
    label: "TONSTAKERS",
    subtitle: "Protocol benchmark",
    rate: 1.078,
    liquidity: "Protocol rate",
    accent: "var(--tonstakers)",
    isBenchmark: true,
    lastUpdated: new Date().toISOString(),
  },
  stonfi: {
    id: "stonfi",
    label: "STON.fi",
    subtitle: "DEX market",
    rate: 1.048,
    liquidity: "Deep pool",
    accent: "var(--stonfi)",
    lastUpdated: new Date().toISOString(),
  },
  dedust: {
    id: "dedust",
    label: "DeDust",
    subtitle: "DEX market",
    rate: 1.074,
    liquidity: "Healthy pool",
    accent: "var(--dedust)",
    lastUpdated: new Date().toISOString(),
  },
};

export const SOURCE_ORDER = ["tonstakers", "stonfi", "dedust"] as const;

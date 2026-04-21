import { calculateOpportunities } from "@/lib/arbitrage";
import type { PriceSnapshot } from "@/lib/types";

export function useArbitrage(prices: PriceSnapshot, amount: number) {
  return calculateOpportunities(prices, amount);
}

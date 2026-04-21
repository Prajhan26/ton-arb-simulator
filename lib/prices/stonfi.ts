import { BASE_SNAPSHOT } from "@/lib/constants";
import type { PricePoint } from "@/lib/types";

const roundRate = (value: number) => Number(value.toFixed(4));

export async function fetchStonfiPrice(): Promise<PricePoint> {
  const seconds = Date.now() / 1000;
  const drift = Math.cos(seconds / 13) * 0.0015;

  return {
    ...BASE_SNAPSHOT.stonfi,
    rate: roundRate(BASE_SNAPSHOT.stonfi.rate + drift),
    lastUpdated: new Date().toISOString(),
  };
}

import { BASE_SNAPSHOT } from "@/lib/constants";
import type { PricePoint } from "@/lib/types";

const roundRate = (value: number) => Number(value.toFixed(4));

export async function fetchDedustPrice(): Promise<PricePoint> {
  const seconds = Date.now() / 1000;
  const drift = Math.sin(seconds / 11) * 0.0017;

  return {
    ...BASE_SNAPSHOT.dedust,
    rate: roundRate(BASE_SNAPSHOT.dedust.rate + drift),
    lastUpdated: new Date().toISOString(),
  };
}

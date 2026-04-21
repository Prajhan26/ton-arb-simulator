import { BASE_SNAPSHOT } from "@/lib/constants";
import type { PricePoint } from "@/lib/types";

const roundRate = (value: number) => Number(value.toFixed(4));

export async function fetchTonstakersPrice(): Promise<PricePoint> {
  const seconds = Date.now() / 1000;
  const drift = Math.sin(seconds / 16) * 0.0018;

  return {
    ...BASE_SNAPSHOT.tonstakers,
    rate: roundRate(BASE_SNAPSHOT.tonstakers.rate + drift),
    lastUpdated: new Date().toISOString(),
  };
}

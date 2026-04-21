import { REFRESH_INTERVAL_MS } from "@/lib/constants";
import { fetchDedustPrice } from "@/lib/prices/dedust";
import { fetchStonfiPrice } from "@/lib/prices/stonfi";
import { fetchTonstakersPrice } from "@/lib/prices/tonstakers";
import type { PriceSnapshot } from "@/lib/types";
import { useEffect, useState } from "react";

const initialState: PriceSnapshot = {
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

export function usePrices() {
  const [prices, setPrices] = useState<PriceSnapshot>(initialState);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatedAt, setUpdatedAt] = useState<string>(initialState.tonstakers.lastUpdated);

  useEffect(() => {
    let cancelled = false;

    const loadPrices = async () => {
      setLoading(true);
      setError(null);

      try {
        const [tonstakers, stonfi, dedust] = await Promise.all([
          fetchTonstakersPrice(),
          fetchStonfiPrice(),
          fetchDedustPrice(),
        ]);

        if (cancelled) {
          return;
        }

        const nextSnapshot = { tonstakers, stonfi, dedust };
        setPrices(nextSnapshot);
        setUpdatedAt(new Date().toISOString());
      } catch (cause) {
        if (!cancelled) {
          setError(cause instanceof Error ? cause.message : "Failed to load prices");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void loadPrices();
    const interval = window.setInterval(() => {
      void loadPrices();
    }, REFRESH_INTERVAL_MS);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, []);

  return { prices, loading, error, updatedAt, refreshIntervalMs: REFRESH_INTERVAL_MS };
}

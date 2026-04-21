import { getPriceDifferenceFromProtocol } from "@/lib/arbitrage";
import type { PricePoint } from "@/lib/types";

export function PriceCard({ price, protocolRate }: { price: PricePoint; protocolRate: number }) {
  const difference =
    price.isBenchmark ? 0 : getPriceDifferenceFromProtocol(price.rate, protocolRate);

  return (
    <article
      className="price-card panel terminal-glow flex h-full flex-col justify-between p-5 transition-transform duration-200 hover:-translate-y-0.5"
      style={{ borderColor: price.accent }}
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">{price.subtitle}</p>
          <h3 className="mt-1 text-lg font-semibold text-primary">{price.label}</h3>
        </div>
        <span className="rounded-full border border-border/80 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-secondary">
          {price.isBenchmark ? "Benchmark" : "DEX"}
        </span>
      </div>

      <div className="mt-6">
        <p className="text-sm text-tertiary">1 tsTON =</p>
        <p className="font-tabular mt-1 text-4xl font-bold tracking-tight text-primary">{price.rate.toFixed(4)} TON</p>
      </div>

      <div className="mt-6 space-y-3 border-t border-border/70 pt-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-secondary">Protocol diff</span>
          <span
            className={`font-tabular font-semibold ${
              price.isBenchmark
                ? "text-secondary"
                : difference > 0
                  ? "text-positive"
                  : difference < 0
                    ? "text-negative"
                    : "text-secondary"
            }`}
          >
            {price.isBenchmark ? "Benchmark" : `${difference > 0 ? "+" : ""}${difference.toFixed(2)}%`}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-secondary">Liquidity</span>
          <span className="font-medium text-primary">{price.liquidity}</span>
        </div>
        <div className="flex items-center justify-between text-xs text-tertiary">
          <span>Updated</span>
          <span className="font-tabular">{new Date(price.lastUpdated).toLocaleTimeString()}</span>
        </div>
      </div>
    </article>
  );
}

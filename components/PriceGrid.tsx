import type { PriceSnapshot } from "@/lib/types";
import { PriceCard } from "@/components/PriceCard";

export function PriceGrid({ prices }: { prices: PriceSnapshot }) {
  return (
    <section className="price-grid grid gap-4 lg:grid-cols-3">
      <PriceCard price={prices.tonstakers} protocolRate={prices.tonstakers.rate} />
      <PriceCard price={prices.stonfi} protocolRate={prices.tonstakers.rate} />
      <PriceCard price={prices.dedust} protocolRate={prices.tonstakers.rate} />
    </section>
  );
}

"use client";

import { ArbitragePanel } from "@/components/ArbitragePanel";
import { Header } from "@/components/Header";
import { PriceGrid } from "@/components/PriceGrid";
import { DEFAULT_AMOUNT } from "@/lib/constants";
import { useArbitrage } from "@/hooks/useArbitrage";
import { usePrices } from "@/hooks/usePrices";
import { useState } from "react";

export default function Page() {
  const { prices, loading, error, updatedAt } = usePrices();
  const [amount, setAmount] = useState(DEFAULT_AMOUNT);
  const opportunities = useArbitrage(prices, amount);

  return (
    <main className="app-shell mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <Header isLoading={loading} updatedAt={updatedAt} />

      {error ? (
        <div className="rounded-xl border border-negative/40 bg-negative-muted/25 px-4 py-3 text-sm text-negative">
          {error}
        </div>
      ) : null}

      <section className="price-shell space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Live prices</p>
            <h2 className="mt-2 text-2xl font-semibold text-primary">Three sources, one benchmark</h2>
          </div>
          <p className="hidden text-sm text-secondary md:block">
            Protocol rate is the benchmark. DEX prices move around it.
          </p>
        </div>
        <PriceGrid prices={prices} />
      </section>

      <ArbitragePanel opportunities={opportunities} amount={amount} onAmountChange={setAmount} />

      <footer className="footer-shell panel flex flex-col gap-3 px-5 py-4 text-sm text-secondary sm:flex-row sm:items-center sm:justify-between">
        <p>Built on the locked scope only.</p>
        <p className="font-tabular">Fee model: 0.3% swap, 0.4% slippage, 0.05 TON gas per transaction</p>
      </footer>
    </main>
  );
}

import { OpportunityCard } from "@/components/OpportunityCard";
import type { Opportunity } from "@/lib/types";

export function ArbitragePanel({
  opportunities,
  amount,
  onAmountChange,
}: {
  opportunities: Opportunity[];
  amount: number;
  onAmountChange: (nextAmount: number) => void;
}) {
  return (
    <section className="arb-shell panel space-y-5 p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Arbitrage opportunities</p>
          <h2 className="mt-2 text-2xl font-semibold text-primary">Cost-aware paths with locked fee assumptions</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-secondary">
            The dashboard keeps the locked scope intact: 4 paths, fee breakdowns, green/red/amber verdicts, and an execute flow.
          </p>
        </div>

        <label className="amount-shell flex items-center gap-3 rounded-xl border border-border/80 bg-base/70 px-4 py-3">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">Amount</span>
          <input
            type="number"
            min={1}
            step={1}
            value={amount}
            onChange={(event) => onAmountChange(Number(event.target.value) || 0)}
            className="w-28 bg-transparent text-right font-tabular text-lg font-semibold text-primary outline-none"
          />
          <span className="text-sm text-secondary">tsTON</span>
        </label>
      </div>

      <div className="opps-grid grid gap-4 xl:grid-cols-2">
        {opportunities.map((opportunity) => (
          <OpportunityCard key={opportunity.id} opportunity={opportunity} />
        ))}
      </div>
    </section>
  );
}

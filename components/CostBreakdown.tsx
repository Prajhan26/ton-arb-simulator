import type { OpportunityCostBreakdown } from "@/lib/types";

const line = (label: string, value: number, negative = false) => (
  <div className="flex items-center justify-between text-sm">
    <span className="text-secondary">{label}</span>
    <span className={`font-tabular font-medium ${negative ? "text-primary" : "text-primary"}`}>
      {value >= 0 ? "+" : "-"}{Math.abs(value).toFixed(2)} TON
    </span>
  </div>
);

export function CostBreakdown({ costs }: { costs: OpportunityCostBreakdown }) {
  return (
    <div className="cost-breakdown rounded-xl border border-border/70 bg-base/70 p-4">
      <div className="space-y-2">
        {line("Gross Profit", costs.grossProfit)}
        {line("Buy fee", costs.buyFee, true)}
        {line("Sell fee", costs.sellFee, true)}
        {line("Slippage", costs.slippage, true)}
        {line("Gas", costs.gas, true)}
      </div>
      <div className="my-3 h-px bg-border/80" />
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold uppercase tracking-[0.12em] text-secondary">Net Profit</span>
        <span
          className={`font-tabular text-lg font-bold ${
            costs.netProfit > 0 ? "text-positive" : costs.netProfit < 0 ? "text-negative" : "text-warning"
          }`}
        >
          {costs.netProfit >= 0 ? "+" : "-"}
          {Math.abs(costs.netProfit).toFixed(2)} TON
        </span>
      </div>
    </div>
  );
}

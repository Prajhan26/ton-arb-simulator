import type { OpportunityStatus } from "@/lib/types";

const styles: Record<OpportunityStatus, string> = {
  profitable: "bg-positive-muted text-positive",
  not_profitable: "bg-negative-muted text-negative",
  requires_wait: "bg-amber-500/10 text-warning",
};

const labels: Record<OpportunityStatus, string> = {
  profitable: "PROFITABLE",
  not_profitable: "NOT PROFITABLE",
  requires_wait: "REQUIRES WAIT",
};

const icons: Record<OpportunityStatus, string> = {
  profitable: "✓",
  not_profitable: "✗",
  requires_wait: "⏳",
};

export function StatusBadge({ status }: { status: OpportunityStatus }) {
  return (
    <span
      className={`status-badge inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] shadow-sm ${styles[status]}`}
    >
      <span aria-hidden="true">{icons[status]}</span>
      {labels[status]}
    </span>
  );
}

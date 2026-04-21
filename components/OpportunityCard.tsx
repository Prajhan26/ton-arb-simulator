"use client";

import { CostBreakdown } from "@/components/CostBreakdown";
import { StatusBadge } from "@/components/StatusBadge";
import { CHAIN, useTonAddress, useTonConnectUI, useTonWallet } from "@tonconnect/ui-react";
import type { Opportunity } from "@/lib/types";
import { useEffect, useMemo, useRef, useState } from "react";

type ExecutionState = "idle" | "pending" | "success" | "error";

export function OpportunityCard({ opportunity }: { opportunity: Opportunity }) {
  const [tonConnectUI] = useTonConnectUI();
  const wallet = useTonWallet();
  const walletAddress = useTonAddress(false);
  const [sending, setSending] = useState(false);
  const [txFeedback, setTxFeedback] = useState<string | null>(null);
  const [executionState, setExecutionState] = useState<ExecutionState>("idle");
  const resetTimerRef = useRef<number | null>(null);

  const canSend = useMemo(() => {
    return opportunity.status === "profitable" && !opportunity.ctaDisabled;
  }, [opportunity.status, opportunity.ctaDisabled]);
  const actionLabel = sending
    ? "Working..."
    : !wallet
      ? "Preview Path"
      : wallet.account.chain === CHAIN.TESTNET
        ? opportunity.cta
        : "Switch to Testnet";
  const executionLabel =
    executionState === "pending"
      ? "Signing"
      : executionState === "success"
        ? "Sent"
        : executionState === "error"
          ? "Failed"
          : null;

  const profitTone =
    opportunity.costs.netProfit > 0 ? "text-positive" : opportunity.costs.netProfit < 0 ? "text-negative" : "text-warning";
  const executionTone =
    executionState === "pending"
      ? "border-warning/40 bg-warning/10 shadow-[0_0_0_1px_rgba(245,158,11,0.12)]"
      : executionState === "success"
        ? "border-positive/40 bg-positive-muted/20 shadow-[0_0_0_1px_rgba(34,197,94,0.12)]"
        : executionState === "error"
          ? "border-negative/40 bg-negative-muted/20 shadow-[0_0_0_1px_rgba(239,68,68,0.12)]"
          : "";

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleExecute = async () => {
    if (!wallet || !walletAddress) {
      setTxFeedback("Demo mode: wallet is optional. Connect one only to test live execution.");
      setExecutionState("idle");
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = window.setTimeout(() => {
        setTxFeedback(null);
        resetTimerRef.current = null;
      }, 5000);
      return;
    }

    if (wallet.account.chain !== CHAIN.TESTNET) {
      setTxFeedback("Switch to Testnet to test live execution.");
      setExecutionState("error");
      return;
    }

    setSending(true);
    setTxFeedback(null);
    setExecutionState("pending");

    try {
      await tonConnectUI.sendTransaction({
        validUntil: Math.floor(Date.now() / 1000) + 60,
        messages: [
          {
            address: walletAddress,
            amount: "10000000",
          },
        ],
      });

      setTxFeedback("Wallet request sent.");
      setExecutionState("success");
    } catch (error) {
      setTxFeedback(error instanceof Error ? error.message : "Transaction failed");
      setExecutionState("error");
    } finally {
      setSending(false);
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = window.setTimeout(() => {
        setTxFeedback(null);
        setExecutionState("idle");
        resetTimerRef.current = null;
      }, 5000);
    }
  };

  return (
    <article
      className={`opp-card panel flex h-full flex-col gap-4 p-5 transition-all duration-200 hover:-translate-y-0.5 ${
        opportunity.status === "profitable" ? "border-positive/40" : opportunity.status === "requires_wait" ? "border-warning/40" : ""
      } ${executionState === "pending" ? "ring-1 ring-warning/20" : executionState === "success" ? "ring-1 ring-positive/20" : ""}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <StatusBadge status={opportunity.status} />
          <h3 className="mt-3 text-lg font-semibold text-primary">{opportunity.label}</h3>
          <p className="mt-1 text-sm text-secondary">{opportunity.route}</p>
        </div>
        <div className="text-right">
          <p className="text-xs uppercase tracking-[0.18em] text-tertiary">Spread</p>
          <p className={`font-tabular mt-1 text-lg font-semibold ${profitTone}`}>
            {opportunity.spreadPercent > 0 ? "+" : ""}
            {opportunity.spreadPercent.toFixed(2)}%
          </p>
        </div>
      </div>

      <div className="price-stats grid gap-3 rounded-xl border border-border/70 bg-base/60 p-4 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-secondary">Buy price</span>
          <span className="font-tabular font-medium text-primary">{opportunity.buyRate.toFixed(4)} TON</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-secondary">Sell price</span>
          <span className="font-tabular font-medium text-primary">{opportunity.sellRate.toFixed(4)} TON</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-secondary">Amount</span>
          <span className="font-tabular font-medium text-primary">{opportunity.amount.toFixed(0)} tsTON</span>
        </div>
      </div>

      <CostBreakdown costs={opportunity.costs} />

      <p className="text-sm leading-6 text-secondary">{opportunity.notes}</p>

      <div className="opp-footer mt-auto flex items-end justify-between gap-3">
        <div className="min-w-0 text-left">
          <p className="text-xs uppercase tracking-[0.18em] text-tertiary">Net profit</p>
          <p className={`font-tabular text-2xl font-bold ${profitTone}`}>
            {opportunity.costs.netProfit > 0 ? "+" : ""}
            {opportunity.costs.netProfit.toFixed(2)} TON
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {executionLabel ? (
              <span
                className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${executionTone}`}
              >
                {executionLabel}
              </span>
            ) : null}
            <span className="max-w-[220px] text-xs text-secondary/90">
              {txFeedback ? txFeedback : wallet ? "Ready to execute." : "Connect a wallet to execute."}
            </span>
          </div>
        </div>
        <button
          type="button"
        disabled={!canSend || sending || opportunity.ctaDisabled}
        onClick={() => {
          void handleExecute();
        }}
          className="cta-button shrink-0 rounded-lg border border-border/80 bg-elevated px-4 py-2 text-sm font-semibold text-primary transition duration-200 hover:border-border hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50"
        >
          {actionLabel}
        </button>
      </div>
    </article>
  );
}

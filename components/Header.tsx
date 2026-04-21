"use client";

import { CHAIN, TonConnectButton, useTonAddress, useTonWallet } from "@tonconnect/ui-react";

const chainLabel = (chain?: string | null) => {
  if (chain === CHAIN.TESTNET) return "Testnet";
  if (chain === CHAIN.MAINNET) return "Mainnet";
  return "Disconnected";
};

export function Header({
  isLoading,
  updatedAt,
}: {
  isLoading: boolean;
  updatedAt: string;
}) {
  const wallet = useTonWallet();
  const address = useTonAddress();
  const chain = chainLabel(wallet?.account.chain);

  return (
    <header className="hero-shell panel subtle-grid flex flex-col gap-5 p-5 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-secondary">TON Arb Simulator</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-primary">
          Honest tsTON arbitrage, with fees and risk baked in.
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-secondary">
          Live-refreshing price cards, locked path logic, and clear net-profit math.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-tertiary">
          <span className="rounded-full border border-border/80 px-2.5 py-1">Auto-refreshes every 10 seconds</span>
          <span className="rounded-full border border-border/80 px-2.5 py-1">
            Updated {isLoading ? "just now" : new Date(updatedAt).toLocaleTimeString()}
          </span>
        </div>
      </div>

      <div className="flex flex-col items-stretch gap-3 lg:items-end">
        <div className="wallet-shell rounded-xl border border-border/80 bg-base/70 px-4 py-3">
          <p className="text-xs uppercase tracking-[0.2em] text-secondary">Wallet</p>
          <p className="mt-1 text-sm text-primary">
            {wallet ? `Connected on ${chain}` : "Wallet is optional for the demo."}
          </p>
          <p className="mt-1 font-tabular text-xs text-tertiary">
            {address ? address : "No wallet connected yet"}
          </p>
          <p className="mt-1 text-[11px] text-tertiary">
            {wallet
              ? "Ready for execute flow."
              : "Demo mode is fully usable without a wallet."}
          </p>
        </div>
        <div className="tonconnect-shell">
          <TonConnectButton className="tonconnect-button" />
        </div>
      </div>
    </header>
  );
}

import { GAS_PER_TX, SLIPPAGE_RATE, SWAP_FEE_RATE } from "@/lib/constants";
import type { Opportunity, OpportunityStatus, PricePoint, PriceSnapshot, SourceId } from "@/lib/types";

const round = (value: number) => Number(value.toFixed(2));
const roundRate = (value: number) => Number(value.toFixed(4));

function calcCosts(params: {
  amount: number;
  buyRate: number;
  sellRate: number;
  buyFeeRate: number;
  sellFeeRate: number;
  buyGasCount: number;
  sellGasCount: number;
  slippageMultiplier?: number;
}) {
  const { amount, buyRate, sellRate, buyFeeRate, sellFeeRate, buyGasCount, sellGasCount, slippageMultiplier = 1 } = params;
  const grossProfit = (sellRate - buyRate) * amount;
  const buyFee = amount * buyRate * buyFeeRate;
  const sellFee = amount * sellRate * sellFeeRate;
  const slippage = amount * ((buyRate + sellRate) / 2) * SLIPPAGE_RATE * slippageMultiplier;
  const gas = (buyGasCount + sellGasCount) * GAS_PER_TX;
  const netProfit = grossProfit - buyFee - sellFee - slippage - gas;

  return {
    grossProfit: round(grossProfit),
    buyFee: round(buyFee),
    sellFee: round(sellFee),
    slippage: round(slippage),
    gas: round(gas),
    netProfit: round(netProfit),
  };
}

function buildOpportunity(params: {
  id: string;
  label: string;
  route: string;
  status?: OpportunityStatus;
  buySource: SourceId;
  sellSource: SourceId;
  amount: number;
  buyRate: number;
  sellRate: number;
  buyFeeRate: number;
  sellFeeRate: number;
  buyGasCount: number;
  sellGasCount: number;
  slippageMultiplier?: number;
  notes: string;
  cta: string;
  ctaDisabled: boolean;
}) : Opportunity {
  const costs = calcCosts({
    amount: params.amount,
    buyRate: params.buyRate,
    sellRate: params.sellRate,
    buyFeeRate: params.buyFeeRate,
    sellFeeRate: params.sellFeeRate,
    buyGasCount: params.buyGasCount,
    sellGasCount: params.sellGasCount,
    slippageMultiplier: params.slippageMultiplier,
  });

  const spreadPercent = params.buyRate === 0 ? 0 : ((params.sellRate - params.buyRate) / params.buyRate) * 100;
  const status = params.status ?? (costs.netProfit > 0 ? "profitable" : "not_profitable");

  return {
    id: params.id,
    label: params.label,
    route: params.route,
    status,
    buySource: params.buySource,
    sellSource: params.sellSource,
    amount: params.amount,
    buyRate: roundRate(params.buyRate),
    sellRate: roundRate(params.sellRate),
    spreadPercent: round(spreadPercent),
    costs,
    notes: params.notes,
    cta: params.cta,
    ctaDisabled: params.ctaDisabled,
  };
}

export function calculateOpportunities(snapshot: PriceSnapshot, amount: number): Opportunity[] {
  return [
    buildOpportunity({
      id: "stonfi-to-dedust",
      label: "STON.fi -> DeDust",
      route: "Cross-DEX",
      buySource: "stonfi",
      sellSource: "dedust",
      amount,
      buyRate: snapshot.stonfi.rate,
      sellRate: snapshot.dedust.rate,
      buyFeeRate: SWAP_FEE_RATE,
      sellFeeRate: SWAP_FEE_RATE,
      buyGasCount: 1,
      sellGasCount: 1,
      notes: "Buy on STON.fi, sell on DeDust when the spread clears fees and slippage.",
      cta: "Execute Path",
      ctaDisabled: false,
    }),
    buildOpportunity({
      id: "dedust-to-stonfi",
      label: "DeDust -> STON.fi",
      route: "Cross-DEX",
      buySource: "dedust",
      sellSource: "stonfi",
      amount,
      buyRate: snapshot.dedust.rate,
      sellRate: snapshot.stonfi.rate,
      buyFeeRate: SWAP_FEE_RATE,
      sellFeeRate: SWAP_FEE_RATE,
      buyGasCount: 1,
      sellGasCount: 1,
      notes: "Reverse the cross-DEX path when DeDust is cheaper than STON.fi.",
      cta: "Execute Arbitrage",
      ctaDisabled: true,
    }),
    buildOpportunity({
      id: "stonfi-to-tonstakers",
      label: "STON.fi -> Tonstakers",
      route: "DEX to Protocol",
      buySource: "stonfi",
      sellSource: "tonstakers",
      amount,
      buyRate: snapshot.stonfi.rate,
      sellRate: snapshot.tonstakers.rate,
      status: "requires_wait",
      buyFeeRate: SWAP_FEE_RATE,
      sellFeeRate: 0,
      buyGasCount: 1,
      sellGasCount: 1,
      slippageMultiplier: 0.7,
      notes: "This path is marked REQUIRES WAIT because the best-rate unstake is delayed.",
      cta: "Best Rate Unstake",
      ctaDisabled: true,
    }),
    buildOpportunity({
      id: "tonstakers-to-stonfi",
      label: "Tonstakers -> STON.fi",
      route: "Protocol to DEX",
      buySource: "tonstakers",
      sellSource: "stonfi",
      amount,
      buyRate: snapshot.tonstakers.rate,
      sellRate: snapshot.stonfi.rate,
      status: "not_profitable",
      buyFeeRate: 0,
      sellFeeRate: SWAP_FEE_RATE,
      buyGasCount: 1,
      sellGasCount: 1,
      notes: "Mint tsTON at the protocol rate, then sell on STON.fi if the market trades rich enough.",
      cta: "Sell tsTON",
      ctaDisabled: true,
    }),
  ];
}

export function getPriceDifferenceFromProtocol(rate: number, protocolRate: number) {
  if (protocolRate === 0) {
    return 0;
  }

  return round(((rate - protocolRate) / protocolRate) * 100);
}

export type SourceId = "tonstakers" | "stonfi" | "dedust";

export type OpportunityStatus = "profitable" | "not_profitable" | "requires_wait";

export interface PricePoint {
  id: SourceId;
  label: string;
  subtitle: string;
  rate: number;
  liquidity: string;
  accent: string;
  isBenchmark?: boolean;
  lastUpdated: string;
}

export interface OpportunityCostBreakdown {
  grossProfit: number;
  buyFee: number;
  sellFee: number;
  slippage: number;
  gas: number;
  netProfit: number;
}

export interface Opportunity {
  id: string;
  label: string;
  route: string;
  status: OpportunityStatus;
  buySource: SourceId;
  sellSource: SourceId;
  amount: number;
  buyRate: number;
  sellRate: number;
  spreadPercent: number;
  costs: OpportunityCostBreakdown;
  notes: string;
  cta: string;
  ctaDisabled: boolean;
}

export interface PriceSnapshot {
  tonstakers: PricePoint;
  stonfi: PricePoint;
  dedust: PricePoint;
}

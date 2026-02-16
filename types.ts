export interface TradeData {
  pair: string;
  time: string;
  type: 'BUY' | 'SELL';
  price: string;
  profit: string;
}

export interface PricingTier {
  name: string;
  price: number;
  features: string[];
  isPopular?: boolean;
}

export type RiskLevel = 'low' | 'balanced' | 'high';

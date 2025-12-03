export interface MetalData {
  name: string;
  symbol: string;
  priceUSD: number;
  pricePKR: number;
  changePercent: number;
  trend: 'up' | 'down';
  high: number;
  low: number;
  yesterday: number;
  monthHigh: number;
  monthLow: number;
}

export interface ChartPoint {
  time: string;
  value: number;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
}

export type TimeRange = '24h' | '7d' | '30d' | '1y';
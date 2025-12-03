import { MetalData, ChartPoint, BlogPost } from './types';

export const METALS: Record<string, MetalData> = {
  GOLD: {
    name: 'Gold 24K',
    symbol: 'Au',
    priceUSD: 2317.50,
    pricePKR: 645000,
    changePercent: 1.25,
    trend: 'up',
    high: 2325.10,
    low: 2305.40,
    yesterday: 2288.90,
    monthHigh: 2400.00,
    monthLow: 2250.00,
  },
  SILVER: {
    name: 'Silver',
    symbol: 'Ag',
    priceUSD: 28.45,
    pricePKR: 7950,
    changePercent: -0.50,
    trend: 'down',
    high: 29.10,
    low: 28.10,
    yesterday: 28.60,
    monthHigh: 30.00,
    monthLow: 26.50,
  },
  PLATINUM: {
    name: 'Platinum',
    symbol: 'Pt',
    priceUSD: 980.20,
    pricePKR: 275000,
    changePercent: 0.15,
    trend: 'up',
    high: 985.00,
    low: 975.00,
    yesterday: 978.70,
    monthHigh: 1050.00,
    monthLow: 920.00,
  },
  PALLADIUM: {
    name: 'Palladium',
    symbol: 'Pd',
    priceUSD: 1050.80,
    pricePKR: 295000,
    changePercent: -1.20,
    trend: 'down',
    high: 1070.00,
    low: 1040.00,
    yesterday: 1063.50,
    monthHigh: 1100.00,
    monthLow: 980.00,
  },
};

export const BLOG_POSTS: BlogPost[] = [
  { id: 1, title: 'Gold Rate Today: Why Prices Are Soaring', excerpt: 'Detailed analysis of market trends influencing the yellow metal.' },
  { id: 2, title: 'Why Gold Price Is Rising in 2024', excerpt: 'Geopolitical factors and inflation data driving the surge.' },
  { id: 3, title: 'Silver Price Prediction 2025', excerpt: 'Expert forecasts for industrial demand and silver valuation.' },
];

// Generate simple mock chart data
export const generateChartData = (points: number, basePrice: number): ChartPoint[] => {
  const data: ChartPoint[] = [];
  let currentPrice = basePrice;
  for (let i = 0; i < points; i++) {
    const change = (Math.random() - 0.5) * (basePrice * 0.02);
    currentPrice += change;
    data.push({
      time: i.toString(),
      value: currentPrice,
    });
  }
  return data;
};
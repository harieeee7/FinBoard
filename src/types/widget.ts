// Widget Types
export interface Widget {
  id: string;
  type: WidgetType;
  title: string;
  description?: string;
  apiEndpoint: string;
  apiProvider: 'alphavantage' | 'finnhub' | 'twelvedata' | 'fmp' | 'iex' | 'polygon' | 'marketstack' | 'tiingo' | 'coingecko' | 'binance' | 'custom';
  refreshInterval?: number;
  dataFormat?: DataFormat;
  x: number;
  y: number;
  w: number;
  h: number;
}

export type WidgetType =
  | 'stock-price'
  | 'market-overview'
  | 'crypto-price'
  | 'forex'
  | 'company-profile'
  | 'chart'
  | 'news'
  | 'custom';

export type DataFormat = 'currency' | 'percentage' | 'number' | 'text';

// Financial Data Types
export interface StockQuote {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap?: number;
  high: number;
  low: number;
  open: number;
  previousClose: number;
}

export interface ChartData {
  timestamp: number;
  value: number;
  volume?: number;
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  url: string;
  publishedAt: number;
  summary?: string;
  sentiment?: 'positive' | 'negative' | 'neutral';
}

export interface CompanyProfile {
  symbol: string;
  name: string;
  description: string;
  sector: string;
  industry: string;
  website: string;
  ceo?: string;
  employees?: number;
  marketCap?: number;
}

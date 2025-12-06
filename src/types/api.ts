// API Types
export interface APIConfig {
  provider: 'alphavantage' | 'finnhub' | 'twelvedata' | 'fmp' | 'iex' | 'polygon' | 'marketstack' | 'tiingo' | 'coingecko' | 'binance' | 'custom';
  apiKey: string;
  baseUrl: string;
  keyParamName?: string;
  rateLimit: {
    requestsPerMinute: number;
    requestsPerDay: number;
  };
}

export interface APIResponse<T = any> {
  data: T;
  error?: string;
  timestamp: number;
}

export interface APIStore {
  configs: APIConfig[];
  activeConfig: APIConfig | null;
  addConfig: (config: APIConfig) => void;
  updateConfig: (provider: string, updates: Partial<APIConfig>) => void;
  setActiveConfig: (provider: string) => void;
  removeConfig: (provider: string) => void;
}

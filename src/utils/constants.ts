/**
 * Application constants
 */

// API Configuration
export const API_CONSTANTS = {
  ALPHA_VANTAGE: {
    BASE_URL: 'https://www.alphavantage.co/query',
    RATE_LIMIT: {
      REQUESTS_PER_MINUTE: 5,
      REQUESTS_PER_DAY: 500,
    },
  },
  FINNHUB: {
    BASE_URL: 'https://finnhub.io/api/v1',
    RATE_LIMIT: {
      REQUESTS_PER_MINUTE: 60,
      REQUESTS_PER_DAY: 10000,
    },
  },
  CACHE_DURATION: 60000, // 1 minute
} as const;

// Widget Configuration
export const WIDGET_CONSTANTS = {
  DEFAULT_REFRESH_INTERVAL: 60000, // 1 minute
  MIN_WIDTH: 3,
  MAX_WIDTH: 12,
  MIN_HEIGHT: 2,
  MAX_HEIGHT: 12,
  DEFAULT_WIDTH: 6,
  DEFAULT_HEIGHT: 4,
} as const;

// Grid Layout Configuration
export const GRID_CONSTANTS = {
  COLUMNS: 12,
  ROW_HEIGHT: 120,
  MARGIN: [20, 20] as [number, number],
  CONTAINER_PADDING: [20, 20] as [number, number],
} as const;

// Storage Keys
export const STORAGE_KEYS = {
  DASHBOARD_STORE: 'finboard-dashboard-storage',
  API_STORE: 'finboard-api-storage',
  THEME_STORE: 'finboard-theme-storage',
} as const;

// Theme
export const THEME_CONSTANTS = {
  LIGHT: 'light',
  DARK: 'dark',
} as const;

// Widget Types
export const WIDGET_TYPES = {
  STOCK_PRICE: 'stock-price',
  MARKET_OVERVIEW: 'market-overview',
  CRYPTO_PRICE: 'crypto-price',
  FOREX: 'forex',
  COMPANY_PROFILE: 'company-profile',
  CHART: 'chart',
  NEWS: 'news',
  CUSTOM: 'custom',
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  API_KEY_MISSING: 'API key not configured. Please add your API key in settings.',
  RATE_LIMIT_EXCEEDED: 'Rate limit exceeded. Using cached data.',
  FETCH_FAILED: 'Failed to fetch data. Please try again.',
  INVALID_SYMBOL: 'Invalid symbol. Please check and try again.',
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  WIDGET_ADDED: 'Widget added successfully!',
  WIDGET_REMOVED: 'Widget removed successfully!',
  SETTINGS_SAVED: 'Settings saved successfully!',
  LAYOUT_SAVED: 'Layout saved successfully!',
} as const;

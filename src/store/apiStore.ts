import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { APIStore } from '../types';

const useAPIStore = create<APIStore>()(
  persist(
    (set) => ({
      configs: [
        {
          provider: 'alphavantage',
          apiKey: '',
          baseUrl: 'https://www.alphavantage.co/query',
          keyParamName: 'apikey',
          rateLimit: {
            requestsPerMinute: 5,
            requestsPerDay: 500,
          },
        },
        {
          provider: 'finnhub',
          apiKey: '',
          baseUrl: 'https://finnhub.io/api/v1',
           keyParamName: 'token',
          rateLimit: {
            requestsPerMinute: 60,
            requestsPerDay: 10000,
          },
        },
        {
          provider: 'twelvedata',
          apiKey: '',
          baseUrl: 'https://api.twelvedata.com',
          keyParamName: 'apikey',
          rateLimit: { requestsPerMinute: 8, requestsPerDay: 800 },
        },
        {
          provider: 'fmp',
          apiKey: '',
          baseUrl: 'https://financialmodelingprep.com/api/v3',
          keyParamName: 'apikey',
          rateLimit: { requestsPerMinute: 60, requestsPerDay: 10000 },
        },
        {
          provider: 'iex',
          apiKey: '',
          baseUrl: 'https://cloud.iexapis.com/stable',
          keyParamName: 'token',
          rateLimit: { requestsPerMinute: 100, requestsPerDay: 100000 },
        },
        {
          provider: 'polygon',
          apiKey: '',
          baseUrl: 'https://api.polygon.io',
          keyParamName: 'apiKey',
          rateLimit: { requestsPerMinute: 60, requestsPerDay: 10000 },
        },
        {
          provider: 'marketstack',
          apiKey: '',
          baseUrl: 'http://api.marketstack.com/v1',
          keyParamName: 'access_key',
          rateLimit: { requestsPerMinute: 25, requestsPerDay: 2000 },
        },
        {
          provider: 'tiingo',
          apiKey: '',
          baseUrl: 'https://api.tiingo.com',
          keyParamName: 'token',
          rateLimit: { requestsPerMinute: 60, requestsPerDay: 10000 },
        },
        {
          provider: 'coingecko',
          apiKey: '',
          baseUrl: 'https://api.coingecko.com/api/v3',
          keyParamName: '',
          rateLimit: { requestsPerMinute: 30, requestsPerDay: 10000 },
        },
        {
          provider: 'binance',
          apiKey: '',
          baseUrl: 'https://api.binance.com',
          keyParamName: '',
          rateLimit: { requestsPerMinute: 1200, requestsPerDay: 100000 },
        },
      ],
      activeConfig: null,

      addConfig: (config) =>
        set((state) => ({
          configs: [...state.configs, config],
        })),

      updateConfig: (provider, updates) =>
        set((state) => ({
          configs: state.configs.map((config) =>
            config.provider === provider ? { ...config, ...updates } : config
          ),
          activeConfig:
            state.activeConfig?.provider === provider
              ? { ...state.activeConfig, ...updates }
              : state.activeConfig,
        })),

      setActiveConfig: (provider) =>
        set((state) => ({
          activeConfig: state.configs.find((c) => c.provider === provider) || null,
        })),

      removeConfig: (provider) =>
        set((state) => ({
          configs: state.configs.filter((c) => c.provider !== provider),
          activeConfig:
            state.activeConfig?.provider === provider ? null : state.activeConfig,
        })),
    }),
    {
      name: 'api-storage',
    }
  )
);

export default useAPIStore;

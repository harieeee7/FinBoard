import React, { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { WidgetContainer } from '../WidgetContainer';
import { AlphaVantageService, FinnhubService, TwelveDataService, FMPService, IEXCloudService, PolygonService, MarketStackService, TiingoService } from '../../services/financialServices';
import useAPIStore from '../../store/apiStore';
import type { Widget, StockQuote } from '../../types';

interface StockPriceWidgetProps {
  widget: Widget;
  onRemove: () => void;
}

const StockPriceWidget: React.FC<StockPriceWidgetProps> = ({ widget, onRemove }) => {
  const [quote, setQuote] = useState<StockQuote | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { configs } = useAPIStore();

  const fetchData = async (forceFresh = false) => {
    setIsLoading(true);
    setError(null);

    try {
      // Extract symbol from API endpoint or use a default
      const urlParams = new URLSearchParams(widget.apiEndpoint.split('?')[1] || '');
      const symbol = urlParams.get('symbol') || 'AAPL';
      // Resolve provider and config. If requested provider lacks API key, attempt fallback.
      let providerToUse = widget.apiProvider;
      let usingFallback = false;
      let config = configs.find((c) => c.provider === providerToUse);
      if (!config || !config.apiKey) {
        const fallback = configs.find((c) => c.provider === 'finnhub' && c.apiKey);
        if (providerToUse !== 'finnhub' && fallback) {
          providerToUse = 'finnhub';
          config = fallback;
          usingFallback = true;
        } else {
          throw new Error(`API key is not configured for ${providerToUse}. Open Settings to add it.`);
        }
      }

      let stockQuote: StockQuote | null = null;

      if (providerToUse === 'alphavantage') {
        const service = new AlphaVantageService(config);
        // Force bypassing cache by clearing internal cache on refresh
        if (forceFresh) (service as any).clearCache?.();
        stockQuote = await service.getStockQuote(symbol);
      } else if (providerToUse === 'finnhub') {
        const service = new FinnhubService(config);
        if (forceFresh) (service as any).clearCache?.();
        stockQuote = await service.getStockQuote(symbol);
      } else if ((providerToUse as any) === 'twelvedata') {
        const service = new TwelveDataService(config);
        if (forceFresh) (service as any).clearCache?.();
        stockQuote = await service.getStockQuote(symbol);
      } else if ((providerToUse as any) === 'fmp') {
        const service = new FMPService(config);
        if (forceFresh) (service as any).clearCache?.();
        stockQuote = await service.getStockQuote(symbol);
      } else if ((providerToUse as any) === 'iex') {
        const service = new IEXCloudService(config);
        if (forceFresh) (service as any).clearCache?.();
        stockQuote = await service.getStockQuote(symbol);
      } else if ((providerToUse as any) === 'polygon') {
        const service = new PolygonService(config);
        if (forceFresh) (service as any).clearCache?.();
        stockQuote = await service.getStockQuote(symbol);
      } else if ((providerToUse as any) === 'marketstack') {
        const service = new MarketStackService(config);
        if (forceFresh) (service as any).clearCache?.();
        stockQuote = await service.getStockQuote(symbol);
      } else if ((providerToUse as any) === 'tiingo') {
        const service = new TiingoService(config);
        if (forceFresh) (service as any).clearCache?.();
        stockQuote = await service.getStockQuote(symbol);
      }

      if (!stockQuote) {
        throw new Error('Failed to fetch stock data');
      }

      // Attach provider and fallback hint for UI
      const enriched = { ...stockQuote, provider: providerToUse, fallbackUsed: usingFallback } as StockQuote & { provider?: string; fallbackUsed?: boolean };
      setQuote(enriched as StockQuote);
    } catch (err: any) {
      setError(err.message || 'Failed to load data');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData(true);
    // Set up auto-refresh if specified and we don't have a config error
    let interval: ReturnType<typeof setInterval> | undefined;
    if (widget.refreshInterval) {
      interval = setInterval(() => fetchData(true), widget.refreshInterval * 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [widget.apiEndpoint, widget.refreshInterval]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  const formatPercent = (value: number) => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
  };

  // Settings option removed per request

  // Expansion removed per request

  return (
    <WidgetContainer
      widget={widget}
      onRemove={onRemove}
      onRefresh={() => fetchData(true)}
      loading={isLoading}
      error={error || undefined}
    >
      {/* When error is due to missing API key, show quick configure action */}
      {error && error.toLowerCase().includes('api key') && (
        <div className="mb-3 p-2 rounded-md bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-200 flex items-center justify-between">
          <span className="text-xs">{error}</span>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('open-settings', { detail: { tab: 'api' } }))}
            className="text-xs px-2 py-1 rounded-md bg-yellow-100 dark:bg-yellow-800 hover:bg-yellow-200 dark:hover:bg-yellow-700"
          >
            Configure API Keys
          </button>
        </div>
      )}
      {quote && (
        <div className="space-y-4">
          {/** Provider notice when falling back */}
          <div className="flex items-center justify-between">
            <div className="text-xs text-gray-500 dark:text-gray-400">
              Provider: <span className="font-medium">{(quote as any).provider}</span>
            </div>
            {(quote as any).fallbackUsed && (
              <div className="text-[11px] px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200 border border-yellow-200 dark:border-yellow-800">
                Using Finnhub due to missing Alpha Vantage key
              </div>
            )}
          </div>
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {quote.symbol}
              </h2>
              <div className={`flex items-center gap-1 ${quote.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {quote.change >= 0 ? (
                  <TrendingUp className="w-5 h-5" />
                ) : (
                  <TrendingDown className="w-5 h-5" />
                )}
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
              {formatCurrency(quote.price)}
            </div>
            <div className={`text-sm font-medium mt-1 ${quote.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(quote.change)} ({formatPercent(quote.changePercent)})
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Open</p>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                {formatCurrency(quote.open)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Previous Close</p>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                {formatCurrency(quote.previousClose)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">High</p>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                {formatCurrency(quote.high)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Low</p>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                {formatCurrency(quote.low)}
              </p>
            </div>
            {quote.volume > 0 && (
              <div className="col-span-2">
                <p className="text-xs text-gray-500 dark:text-gray-400">Volume</p>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  {quote.volume.toLocaleString()}
                </p>
              </div>
            )}
            {quote.marketCap && (
              <div className="col-span-2">
                <p className="text-xs text-gray-500 dark:text-gray-400">Market Cap</p>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  ${(quote.marketCap / 1000000000).toFixed(2)}B
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </WidgetContainer>
  );
};

export default StockPriceWidget;

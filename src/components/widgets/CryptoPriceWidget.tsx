import React, { useEffect, useState } from 'react';
import { WidgetContainer } from '../WidgetContainer';
import type { Widget } from '../../types';

interface CryptoPriceWidgetProps {
  widget: Widget;
  onRemove: () => void;
}

const CryptoPriceWidget: React.FC<CryptoPriceWidgetProps> = ({ widget, onRemove }) => {
  const [price, setPrice] = useState<number | null>(null);
  const [change24h, setChange24h] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Settings option removed per requestik

  const symbolToCoingeckoId = (sym: string) => {
    const s = sym.trim().toLowerCase();
    if (s === 'btc' || s === 'bitcoin') return 'bitcoin';
    if (s === 'eth' || s === 'ethereum') return 'ethereum';
    if (s === 'ada' || s === 'cardano') return 'cardano';
    return 'bitcoin';
  };

  const fetchCrypto = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const urlParams = new URLSearchParams(widget.apiEndpoint.split('?')[1] || '');
      const symbol = urlParams.get('symbol') || 'BTC';
      const id = symbolToCoingeckoId(symbol);
      const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${id}&vs_currencies=usd&include_24hr_change=true`);
      if (!res.ok) throw new Error('Failed to fetch crypto price');
      const data = await res.json();
      const entry = data[id];
      setPrice(entry.usd ?? null);
      setChange24h(entry.usd_24h_change ?? null);
    } catch (e: any) {
      setError(e.message || 'Failed to load crypto data');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCrypto();
    if (widget.refreshInterval) {
      const i = setInterval(fetchCrypto, widget.refreshInterval * 1000);
      return () => clearInterval(i);
    }
  }, [widget.apiEndpoint, widget.refreshInterval]);

  const formatCurrency = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  const formatPercent = (value: number) => `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;

  return (
    <WidgetContainer widget={widget} onRemove={onRemove} onRefresh={fetchCrypto} loading={isLoading} error={error || undefined}>
      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{widget.title || 'Crypto Price'}</h2>
        {price != null ? (
          <>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">{formatCurrency(price)}</p>
            {change24h != null && (
              <p className={`text-sm font-medium ${change24h >= 0 ? 'text-green-600' : 'text-red-600'}`}>{formatPercent(change24h)}</p>
            )}
          </>
        ) : (
          <p className="text-sm text-gray-600 dark:text-gray-400">Support for crypto prices is coming soon.</p>
        )}
        <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-700 dark:text-gray-300">Detailed crypto info will appear here once integrated.</p>
        </div>
      </div>
    </WidgetContainer>
  );
};

export default CryptoPriceWidget;

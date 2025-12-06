import React, { useMemo, useState } from 'react';
import { X, Key, Save, Check, Info } from 'lucide-react';
import useAPIStore from '../../store/apiStore';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const { configs, addConfig, updateConfig } = useAPIStore();
  const [saved, setSaved] = useState(false);

  // Providers that generally require API keys (crypto ones typically don't)
  const providerOrder = useMemo(
    () => [
      'alphavantage',
      'finnhub',
      'twelvedata',
      'fmp',
      'iex',
      'polygon',
      'marketstack',
      'tiingo',
      'coingecko',
      'binance',
    ] as const,
    []
  );

  const [keys, setKeys] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    providerOrder.forEach((p) => {
      initial[p] = configs.find((c) => c.provider === p)?.apiKey || '';
    });
    return initial;
  });

  const providerMeta: Record<string, { name: string; signup?: string; requiresKey: boolean; theme: 'blue' | 'purple' | 'emerald' | 'amber' | 'indigo' | 'pink' | 'cyan' | 'slate' }> = {
    alphavantage: { name: 'Alpha Vantage', signup: 'https://www.alphavantage.co/support/#api-key', requiresKey: true, theme: 'blue' },
    finnhub: { name: 'Finnhub', signup: 'https://finnhub.io/register', requiresKey: true, theme: 'purple' },
    twelvedata: { name: 'Twelve Data', signup: 'https://twelvedata.com/signup', requiresKey: true, theme: 'emerald' },
    fmp: { name: 'Financial Modeling Prep', signup: 'https://site.financialmodelingprep.com/developer/docs/pricing', requiresKey: true, theme: 'amber' },
    iex: { name: 'IEX Cloud', signup: 'https://iexcloud.io', requiresKey: true, theme: 'indigo' },
    polygon: { name: 'Polygon.io', signup: 'https://polygon.io', requiresKey: true, theme: 'pink' },
    marketstack: { name: 'MarketStack', signup: 'https://marketstack.com/product', requiresKey: true, theme: 'cyan' },
    tiingo: { name: 'Tiingo', signup: 'https://api.tiingo.com/', requiresKey: true, theme: 'slate' },
    coingecko: { name: 'CoinGecko', signup: 'https://www.coingecko.com/api/documentation', requiresKey: false, theme: 'emerald' },
    binance: { name: 'Binance', signup: 'https://binance-docs.github.io/apidocs/spot/en/', requiresKey: false, theme: 'amber' },
  };

  const themeClasses: Record<string, { container: string; border: string; icon: string }> = {
    blue: {
      container: 'from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20',
      border: 'border-blue-200 dark:border-blue-800',
      icon: 'from-blue-500 to-indigo-600',
    },
    purple: {
      container: 'from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20',
      border: 'border-purple-200 dark:border-purple-800',
      icon: 'from-purple-500 to-pink-600',
    },
    emerald: {
      container: 'from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20',
      border: 'border-emerald-200 dark:border-emerald-800',
      icon: 'from-emerald-500 to-teal-600',
    },
    amber: {
      container: 'from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20',
      border: 'border-amber-200 dark:border-amber-800',
      icon: 'from-amber-500 to-orange-600',
    },
    indigo: {
      container: 'from-indigo-50 to-violet-50 dark:from-indigo-900/20 dark:to-violet-900/20',
      border: 'border-indigo-200 dark:border-indigo-800',
      icon: 'from-indigo-500 to-violet-600',
    },
    pink: {
      container: 'from-pink-50 to-rose-50 dark:from-pink-900/20 dark:to-rose-900/20',
      border: 'border-pink-200 dark:border-pink-800',
      icon: 'from-pink-500 to-rose-600',
    },
    cyan: {
      container: 'from-cyan-50 to-sky-50 dark:from-cyan-900/20 dark:to-sky-900/20',
      border: 'border-cyan-200 dark:border-cyan-800',
      icon: 'from-cyan-500 to-sky-600',
    },
    slate: {
      container: 'from-slate-50 to-gray-50 dark:from-slate-900/20 dark:to-gray-900/20',
      border: 'border-slate-200 dark:border-slate-800',
      icon: 'from-slate-500 to-gray-600',
    },
  };

  const handleChange = (provider: string, value: string) => {
    setKeys((prev) => ({ ...prev, [provider]: value }));
  };

  const handleSave = () => {
    const providerDefaults: Record<string, { baseUrl: string; rateLimit: { requestsPerMinute: number; requestsPerDay: number } }> = {
      alphavantage: { baseUrl: 'https://www.alphavantage.co/query', rateLimit: { requestsPerMinute: 5, requestsPerDay: 500 } },
      finnhub: { baseUrl: 'https://finnhub.io/api/v1', rateLimit: { requestsPerMinute: 60, requestsPerDay: 10000 } },
      twelvedata: { baseUrl: 'https://api.twelvedata.com', rateLimit: { requestsPerMinute: 8, requestsPerDay: 5000 } },
      fmp: { baseUrl: 'https://financialmodelingprep.com/api', rateLimit: { requestsPerMinute: 30, requestsPerDay: 10000 } },
      iex: { baseUrl: 'https://cloud.iexapis.com/stable', rateLimit: { requestsPerMinute: 50, requestsPerDay: 50000 } },
      polygon: { baseUrl: 'https://api.polygon.io', rateLimit: { requestsPerMinute: 300, requestsPerDay: 100000 } },
      marketstack: { baseUrl: 'http://api.marketstack.com/v1', rateLimit: { requestsPerMinute: 25, requestsPerDay: 10000 } },
      tiingo: { baseUrl: 'https://api.tiingo.com', rateLimit: { requestsPerMinute: 60, requestsPerDay: 10000 } },
      coingecko: { baseUrl: 'https://api.coingecko.com/api/v3', rateLimit: { requestsPerMinute: 50, requestsPerDay: 50000 } },
      binance: { baseUrl: 'https://api.binance.com/api/v3', rateLimit: { requestsPerMinute: 1200, requestsPerDay: 100000 } },
    };

    providerOrder.forEach((provider) => {
      const apiKey = keys[provider];
      const existing = configs.find((c) => c.provider === provider);
      if (!existing && !apiKey && providerMeta[provider].requiresKey) {
        // Skip creating empty config for providers that need keys
        return;
      }
      if (existing) {
        updateConfig(provider, { apiKey });
      } else {
        // Create a config using known defaults
        const defaults = providerDefaults[provider] || { baseUrl: '', rateLimit: { requestsPerMinute: 60, requestsPerDay: 10000 } };
        addConfig({ provider, apiKey, baseUrl: defaults.baseUrl, rateLimit: defaults.rateLimit });
      }
    });

    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl mx-4 overflow-hidden animate-in zoom-in duration-200">
        {/* Header with gradient */}
        <div className="relative px-6 py-5 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-700">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary-500 via-indigo-500 to-purple-500"></div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-primary-500 to-indigo-600 rounded-xl shadow-lg">
                <Key className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">API Settings</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">Configure your API keys</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-xl transition-all duration-200 hover:scale-110 active:scale-95 group"
            >
              <X className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors" />
            </button>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          {providerOrder.map((provider) => {
            const meta = providerMeta[provider];
            const theme = themeClasses[meta.theme];
            return (
              <div
                key={provider}
                className={`p-5 bg-gradient-to-br ${theme.container} rounded-xl border ${theme.border}`}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className={`p-2 bg-gradient-to-br ${theme.icon} rounded-lg shadow-md`}>
                    <Key className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white">{meta.name}</h3>
                    {meta.requiresKey ? (
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        Requires API key. Get yours at{' '}
                        {meta.signup && (
                          <a
                            href={meta.signup}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary-600 dark:text-primary-400 hover:underline font-medium"
                          >
                            {meta.name}
                          </a>
                        )}
                      </p>
                    ) : (
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 flex items-center gap-1">
                        <Info className="w-4 h-4" /> No API key required
                      </p>
                    )}
                  </div>
                </div>
                {meta.requiresKey ? (
                  <input
                    type="password"
                    value={keys[provider]}
                    onChange={(e) => handleChange(provider, e.target.value)}
                    placeholder={`Enter your ${meta.name} API key`}
                    className="w-full px-4 py-3 bg-white dark:bg-gray-700 border-2 rounded-xl focus:border-primary-500 dark:focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-200 outline-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                  />
                ) : (
                  <input
                    type="text"
                    value={keys[provider]}
                    onChange={(e) => handleChange(provider, e.target.value)}
                    placeholder={`Optional: override default ${meta.name} token`}
                    className="w-full px-4 py-3 bg-white dark:bg-gray-700 border-2 rounded-xl focus:border-primary-500 dark:focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-200 outline-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                  />
                )}
              </div>
            );
          })}

        </div>

        {/* Sticky action bar */}
        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 bg-white/90 dark:bg-gray-800/90 backdrop-blur sticky bottom-0">
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-medium rounded-xl transition-all duration-200"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saved}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-700 hover:to-indigo-700 text-white font-medium rounded-xl transition-all duration-200 disabled:opacity-80 flex items-center justify-center gap-2"
            >
              {saved ? (
                <>
                  <Check className="w-5 h-5" />
                  Saved!
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  Save Settings
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

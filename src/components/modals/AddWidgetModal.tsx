import React, { useState } from 'react';
import { X, TrendingUp, DollarSign, Globe, BarChart3, LineChart, Plus, RefreshCw, Database, Grid } from 'lucide-react';
import type { WidgetType } from '../../types';
type APIProvider = 'alphavantage' | 'finnhub' | 'twelvedata' | 'fmp' | 'iex' | 'polygon' | 'marketstack' | 'tiingo' | 'coingecko' | 'binance';
import useDashboardStore from '../../store/dashboardStore';
import { WIDGET_CONSTANTS } from '../../utils/constants';

interface AddWidgetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const widgetTypes: { type: WidgetType; label: string; description: string; icon: React.ComponentType<any> }[] = [
  {
    type: 'stock-price',
    label: 'Stock Price',
    description: 'Real-time stock quotes and prices',
    icon: TrendingUp,
  },
  {
    type: 'market-overview',
    label: 'Market Overview',
    description: 'Broad market indices and trends',
    icon: BarChart3,
  },
  {
    type: 'crypto-price',
    label: 'Cryptocurrency',
    description: 'Crypto prices and market data',
    icon: DollarSign,
  },
  {
    type: 'forex',
    label: 'Forex',
    description: 'Foreign exchange rates',
    icon: Globe,
  },
  {
    type: 'chart',
    label: 'Custom Chart',
    description: 'Interactive price charts',
    icon: LineChart,
  },
];

const apiProviders: { value: APIProvider; label: string; hint?: string }[] = [
  { value: 'alphavantage', label: 'Alpha Vantage' },
  { value: 'finnhub', label: 'Finnhub' },
  { value: 'twelvedata', label: 'Twelve Data' },
  { value: 'fmp', label: 'FinancialModelingPrep' },
  { value: 'iex', label: 'IEX Cloud' },
  { value: 'polygon', label: 'Polygon.io' },
  { value: 'marketstack', label: 'MarketStack' },
  { value: 'tiingo', label: 'Tiingo' },
  { value: 'coingecko', label: 'CoinGecko' },
  { value: 'binance', label: 'Binance (Crypto)' },
];

const refreshIntervals = [
  { value: 30, label: '30 seconds' },
  { value: 60, label: '1 minute' },
  { value: 300, label: '5 minutes' },
  { value: 900, label: '15 minutes' },
  { value: 1800, label: '30 minutes' },
];

const dataFormats = [
  { value: 'currency', label: 'Currency' },
  { value: 'percentage', label: 'Percentage' },
  { value: 'number', label: 'Number' },
];

export const AddWidgetModal: React.FC<AddWidgetModalProps> = ({ isOpen, onClose }) => {
  const [selectedType, setSelectedType] = useState<WidgetType>('stock-price');
  const [title, setTitle] = useState('');
  const [symbol, setSymbol] = useState('');
  const [apiProvider, setApiProvider] = useState<APIProvider>('alphavantage');
  const [refreshInterval, setRefreshInterval] = useState<number>(60);
  const [dataFormat, setDataFormat] = useState<string>('currency');
  const [widgetWidth, setWidgetWidth] = useState<number>(WIDGET_CONSTANTS.DEFAULT_WIDTH);
  const [widgetHeight, setWidgetHeight] = useState<number>(WIDGET_CONSTANTS.DEFAULT_HEIGHT);
  const addWidget = useDashboardStore((state) => state.addWidget);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !symbol.trim()) {
      return;
    }

    const endpointBase = selectedType === 'crypto-price' ? '/crypto' : '/quote';
    addWidget({
      type: selectedType,
      title: title.trim(),
      description: `${symbol.trim().toUpperCase()} ${selectedType} widget`,
      apiEndpoint: `${endpointBase}?symbol=${symbol.trim().toUpperCase()}`,
      apiProvider: apiProvider,
      refreshInterval: refreshInterval,
      dataFormat: dataFormat as any,
      x: 0,
      y: 0,
      w: widgetWidth,
      h: widgetHeight,
    });

    // Reset form
    setTitle('');
    setSymbol('');
    setSelectedType('stock-price');
    setApiProvider('alphavantage');
    setRefreshInterval(60);
    setDataFormat('currency');
    setWidgetWidth(WIDGET_CONSTANTS.DEFAULT_WIDTH);
    setWidgetHeight(WIDGET_CONSTANTS.DEFAULT_HEIGHT);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-hidden flex flex-col animate-in zoom-in duration-200">
        {/* Header with gradient */}
        <div className="relative px-6 py-5 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-700">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary-500 via-indigo-500 to-purple-500"></div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-primary-500 to-indigo-600 rounded-xl shadow-lg">
                <Plus className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Add New Widget</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">Choose a widget type and configure it</p>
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

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6">
          {/* Widget Type Selection */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-3">
              Widget Type
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {widgetTypes.map(({ type, label, description, icon: Icon }) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedType(type)}
                  className={`p-4 rounded-xl border-2 text-left transition-all duration-200 hover:scale-105 active:scale-95 group ${
                    selectedType === type
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 shadow-lg shadow-primary-500/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-700 bg-white dark:bg-gray-700'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg transition-all duration-200 ${
                      selectedType === type
                        ? 'bg-gradient-to-br from-primary-500 to-indigo-600 shadow-md'
                        : 'bg-gray-100 dark:bg-gray-600 group-hover:bg-primary-100 dark:group-hover:bg-primary-800'
                    }`}>
                      <Icon className={`w-5 h-5 ${
                        selectedType === type
                          ? 'text-white'
                          : 'text-gray-600 dark:text-gray-300 group-hover:text-primary-600 dark:group-hover:text-primary-400'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <div className={`font-semibold mb-1 ${
                        selectedType === type
                          ? 'text-primary-700 dark:text-primary-300'
                          : 'text-gray-900 dark:text-white'
                      }`}>
                        {label}
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">
                        {description}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Title Input */}
          <div className="mb-4">
            <label htmlFor="title" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Widget Title
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Apple Stock"
              className="w-full px-4 py-3 bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:border-primary-500 dark:focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-200 outline-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
              required
            />
          </div>

          {/* Symbol Input */}
          <div className="mb-4">
            <label htmlFor="symbol" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Symbol <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="symbol"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value.toUpperCase())}
              placeholder="e.g., AAPL, MSFT, GOOGL"
              className="w-full px-4 py-3 bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:border-primary-500 dark:focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-200 outline-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 uppercase font-mono"
              required
            />
          </div>

          {/* API Provider Selection */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
              <Database className="w-4 h-4 inline-block mr-1" />
              API Provider <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              {apiProviders.map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setApiProvider(value)}
                  className={`px-4 py-3 rounded-xl border-2 font-medium transition-all duration-200 hover:scale-105 active:scale-95 ${
                    apiProvider === value
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 shadow-lg shadow-primary-500/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-700 bg-white dark:bg-gray-700 text-gray-900 dark:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Refresh Interval */}
          <div className="mb-4">
            <label htmlFor="refresh" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
              <RefreshCw className="w-4 h-4 inline-block mr-1" />
              Refresh Interval
            </label>
            <select
              id="refresh"
              value={refreshInterval}
              onChange={(e) => setRefreshInterval(Number(e.target.value))}
              className="w-full px-4 py-3 bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:border-primary-500 dark:focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-200 outline-none text-gray-900 dark:text-white cursor-pointer"
            >
              {refreshIntervals.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          {/* Data Format */}
          <div className="mb-4">
            <label htmlFor="format" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Display Format
            </label>
            <select
              id="format"
              value={dataFormat}
              onChange={(e) => setDataFormat(e.target.value)}
              className="w-full px-4 py-3 bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:border-primary-500 dark:focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-200 outline-none text-gray-900 dark:text-white cursor-pointer"
            >
              {dataFormats.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          {/* Widget Size Configuration */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
              <Grid className="w-4 h-4 inline-block mr-1" />
              Widget Size
            </label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="width" className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                  Width (columns)
                </label>
                <input
                  type="number"
                  id="width"
                  min={WIDGET_CONSTANTS.MIN_WIDTH}
                  max={WIDGET_CONSTANTS.MAX_WIDTH}
                  value={widgetWidth}
                  onChange={(e) => setWidgetWidth(Number(e.target.value))}
                  className="w-full px-4 py-2 bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:border-primary-500 dark:focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-200 outline-none text-gray-900 dark:text-white"
                />
              </div>
              <div>
                <label htmlFor="height" className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                  Height (rows)
                </label>
                <input
                  type="number"
                  id="height"
                  min={WIDGET_CONSTANTS.MIN_HEIGHT}
                  max={WIDGET_CONSTANTS.MAX_HEIGHT}
                  value={widgetHeight}
                  onChange={(e) => setWidgetHeight(Number(e.target.value))}
                  className="w-full px-4 py-2 bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:border-primary-500 dark:focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-200 outline-none text-gray-900 dark:text-white"
                />
              </div>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              Current size: {widgetWidth} × {widgetHeight} (Width × Height)
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-medium rounded-xl transition-all duration-200 hover:scale-105 active:scale-95"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!title.trim() || !symbol.trim()}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-700 hover:to-indigo-700 text-white font-medium rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg hover:shadow-xl disabled:shadow-none"
            >
              Add Widget
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

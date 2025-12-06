import React from 'react';
import { X, RefreshCw, Settings } from 'lucide-react';
import type { Widget } from '../types';

interface WidgetContainerProps {
  widget: Widget;
  onRemove: () => void;
  onRefresh?: () => void;
  onSettings?: () => void;
  children: React.ReactNode;
  error?: string;
  loading?: boolean;
  confirmDelete?: boolean;
}

export const WidgetContainer: React.FC<WidgetContainerProps> = ({
  widget,
  onRemove,
  onRefresh,
  onSettings,
  children,
  error,
  loading,
  confirmDelete = true,
}) => {
  const handleRemove = () => {
    if (!confirmDelete) {
      onRemove();
      return;
    }
    const ok = window.confirm(`Remove widget: ${widget.title || 'Untitled'}?`);
    if (ok) onRemove();
  };
  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700 overflow-hidden group">
      {/* Gradient accent bar */}
      <div className="h-1 bg-gradient-to-r from-primary-500 via-indigo-500 to-purple-500"></div>
      
      {/* Header */}
      <div className="px-7 py-5 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-700">
        <div className="flex items-center justify-between">
          <h3 className="widget-drag-handle cursor-move text-xl font-semibold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-primary-500 to-indigo-500 animate-pulse"></span>
            {widget.title}
          </h3>
          
          <div className="flex items-center gap-2 opacity-100 transition-opacity duration-200">
            {onRefresh && (
              <button
                onClick={onRefresh}
                disabled={loading}
                className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-all duration-200 hover:scale-110 active:scale-95"
                title="Refresh"
              >
                <RefreshCw 
                  className={`w-4 h-4 text-gray-600 dark:text-gray-300 ${
                    loading ? 'animate-spin' : 'hover:rotate-180 transition-transform duration-500'
                  }`} 
                />
              </button>
            )}
            
            {onSettings && (
              <button
                onClick={onSettings}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 rounded-xl transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
                title="Settings"
                aria-label="Widget settings"
              >
                <Settings className="w-5 h-5 text-gray-700 dark:text-gray-200" />
                <span className="text-xs sm:text-sm font-medium text-gray-800 dark:text-gray-100">Settings</span>
              </button>
            )}
            
            <button
              onClick={handleRemove}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-xl transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500/30"
              title="Remove"
              aria-label="Remove widget"
            >
              <X className="w-5 h-5 text-gray-700 dark:text-gray-200" />
              <span className="text-xs sm:text-sm font-medium text-gray-800 dark:text-gray-100">Remove</span>
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 overflow-auto relative">
        {loading && (
          <div className="absolute inset-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm flex items-center justify-center z-10">
            <div className="flex flex-col items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 rounded-full border-4 border-gray-200 dark:border-gray-700"></div>
                <div className="absolute inset-0 w-12 h-12 rounded-full border-4 border-t-primary-600 border-r-indigo-600 border-b-purple-600 border-l-transparent animate-spin"></div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Loading...</p>
            </div>
          </div>
        )}
        
        {error ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center p-6 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-red-100 dark:bg-red-900/40 flex items-center justify-center">
                <X className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
              <p className="text-red-800 dark:text-red-200 font-medium mb-1">Error</p>
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
              {onRefresh && (
                <button
                  onClick={onRefresh}
                  className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors duration-200 flex items-center gap-2 mx-auto group/retry"
                >
                  <RefreshCw className="w-4 h-4 group-hover/retry:rotate-180 transition-transform duration-500" />
                  Try Again
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="h-full">
            {children}
          </div>
        )}
      </div>
    </div>
  );
};

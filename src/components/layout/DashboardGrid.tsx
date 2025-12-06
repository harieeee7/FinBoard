import React, { useState } from 'react';
import GridLayout, { type Layout } from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import { Plus, LayoutGrid, Sparkles } from 'lucide-react';
import useDashboardStore from '../../store/dashboardStore';
import StockPriceWidget from '../widgets/StockPriceWidget';
import CryptoPriceWidget from '../widgets/CryptoPriceWidget';
import ChartWidget from '../widgets/ChartWidget';
import { AddWidgetModal } from '../modals/AddWidgetModal';
import type { Widget } from '../../types';

const Dashboard: React.FC = () => {
  const { widgets, removeWidget, updateWidgetLayout } = useDashboardStore();
  const [isAddWidgetModalOpen, setIsAddWidgetModalOpen] = useState(false);

  const handleLayoutChange = (layout: Layout[]) => {
    layout.forEach((item) => {
      updateWidgetLayout(item.i, {
        x: item.x,
        y: item.y,
        w: item.w,
        h: item.h,
      });
    });
  };

  const renderWidget = (widget: Widget) => {
    switch (widget.type) {
      case 'stock-price':
        return (
          <StockPriceWidget
            key={widget.id}
            widget={widget}
            onRemove={() => removeWidget(widget.id)}
          />
        );
      case 'crypto-price':
        return (
          <CryptoPriceWidget
            key={widget.id}
            widget={widget}
            onRemove={() => removeWidget(widget.id)}
          />
        );
      case 'chart':
        return (
          <ChartWidget
            key={widget.id}
            widget={widget}
            onRemove={() => removeWidget(widget.id)}
          />
        );
      default:
        return (
          <div key={widget.id} className="p-4 bg-white dark:bg-gray-800 rounded-lg">
            <p className="text-gray-600 dark:text-gray-400">
              Widget type "{widget.type}" not implemented
            </p>
          </div>
        );
    }
  };

  const layout: Layout[] = widgets.map((widget) => ({
    i: widget.id,
    x: widget.x,
    y: widget.y,
    w: widget.w,
    h: widget.h,
    minW: 2,
    minH: 2,
  }));

  return (
    <div className="h-full w-full bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-auto">
      {/* Enhanced Dashboard Header */}
      <div className="px-6 py-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl shadow-lg">
              <LayoutGrid className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
                My Dashboard
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                {widgets.length} {widgets.length === 1 ? 'widget' : 'widgets'} active
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsAddWidgetModalOpen(true)}
            className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
          >
            <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-200" />
            <span className="font-semibold">Add Widget</span>
          </button>
        </div>
      </div>

      {/* Grid Layout or Empty State */}
      <div className="px-6 pb-6">
        {widgets.length > 0 ? (
          <GridLayout
            className="layout"
            layout={layout}
            cols={12}
            rowHeight={100}
            width={1200}
            onLayoutChange={handleLayoutChange}
            draggableHandle=".widget-drag-handle"
            isResizable={true}
            isDraggable={true}
            compactType="vertical"
            preventCollision={false}
            margin={[16, 16]}
          >
            {widgets.map((widget) => (
              <div key={widget.id}>
                {renderWidget(widget)}
              </div>
            ))}
          </GridLayout>
        ) : (
          <div className="flex items-center justify-center min-h-[500px]">
            <div className="text-center max-w-md">
              {/* Animated Empty State */}
              <div className="relative mb-8">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-primary-200 to-indigo-200 dark:from-primary-900 dark:to-indigo-900 rounded-full blur-3xl opacity-50 animate-pulse"></div>
                </div>
                <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700">
                  <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-indigo-500 rounded-2xl flex items-center justify-center transform rotate-3 shadow-lg">
                    <LayoutGrid className="w-10 h-10 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                    Your Dashboard Awaits
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                    Start building your personalized financial dashboard by adding widgets to track stocks, markets, and more.
                  </p>
                  <div className="space-y-3">
                    <button
                      onClick={() => setIsAddWidgetModalOpen(true)}
                      className="w-full px-6 py-4 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2"
                    >
                      <Plus className="w-5 h-5" />
                      Add Your First Widget
                    </button>
                    <div className="flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <Sparkles className="w-4 h-4" />
                      <span>Track stocks, crypto, forex & more</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Tips */}
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow border border-gray-200 dark:border-gray-700">
                  <div className="text-2xl mb-2">📈</div>
                  <p className="text-xs font-medium text-gray-700 dark:text-gray-300">Real-time Data</p>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow border border-gray-200 dark:border-gray-700">
                  <div className="text-2xl mb-2">🎨</div>
                  <p className="text-xs font-medium text-gray-700 dark:text-gray-300">Drag & Drop</p>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow border border-gray-200 dark:border-gray-700">
                  <div className="text-2xl mb-2">⚡</div>
                  <p className="text-xs font-medium text-gray-700 dark:text-gray-300">Auto Refresh</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add Widget Modal */}
      {isAddWidgetModalOpen && (
        <AddWidgetModal
          isOpen={isAddWidgetModalOpen}
          onClose={() => setIsAddWidgetModalOpen(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;

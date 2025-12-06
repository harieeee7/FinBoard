import React from 'react';
import { WidgetContainer } from '../WidgetContainer';
import type { Widget } from '../../types';

interface ChartWidgetProps {
  widget: Widget;
  onRemove: () => void;
}

const ChartWidget: React.FC<ChartWidgetProps> = ({ widget, onRemove }) => {
  // Expansion removed per request
  return (
    <WidgetContainer widget={widget} onRemove={onRemove} onRefresh={() => {}} loading={false}>
      <div className="h-full">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{widget.title || 'Chart'}</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Chart widget placeholder. Configure symbol and data source.</p>
          </div>
        </div>
        <div className="mt-3 border-t border-gray-200 dark:border-gray-700 pt-3">
          <p className="text-sm text-gray-700 dark:text-gray-300">Expanded chart area for detailed view will appear here.</p>
        </div>
      </div>
    </WidgetContainer>
  );
};

export default ChartWidget;

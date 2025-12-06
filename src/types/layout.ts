import type { Widget } from './widget';

// Dashboard Layout Types
export interface DashboardLayout {
  id: string;
  name: string;
  widgets: Widget[];
  createdAt: number;
  updatedAt: number;
}

export interface DashboardStore {
  layouts: DashboardLayout[];
  currentLayout: DashboardLayout | null;
  widgets: Widget[];
  addWidget: (widget: Omit<Widget, 'id'>) => void;
  removeWidget: (id: string) => void;
  updateWidget: (id: string, updates: Partial<Widget>) => void;
  updateWidgetLayout: (id: string, layout: { x: number; y: number; w: number; h: number }) => void;
  setCurrentLayout: (layoutId: string) => void;
  createLayout: (name: string) => void;
  deleteLayout: (id: string) => void;
}

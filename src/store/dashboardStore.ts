import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { DashboardStore, DashboardLayout, Widget } from '../types';

const generateId = () => Math.random().toString(36).substring(2, 11);

const initialWidgets: Widget[] = [];

const useDashboardStore = create<DashboardStore>()(
  persist(
    (set) => ({
      layouts: [
        {
          id: 'default',
          name: 'Default Dashboard',
          widgets: initialWidgets,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        },
      ],
      currentLayout: {
        id: 'default',
        name: 'Default Dashboard',
        widgets: initialWidgets,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
      widgets: initialWidgets,

      addWidget: (widget) =>
        set((state) => {
          const newWidget: Widget = {
            ...widget,
            id: generateId(),
          };
          
          const updatedLayouts = state.layouts.map((layout) =>
            layout.id === state.currentLayout?.id
              ? {
                  ...layout,
                  widgets: [...layout.widgets, newWidget],
                  updatedAt: Date.now(),
                }
              : layout
          );

          return {
            widgets: [...state.widgets, newWidget],
            layouts: updatedLayouts,
            currentLayout: state.currentLayout
              ? {
                  ...state.currentLayout,
                  widgets: [...state.currentLayout.widgets, newWidget],
                  updatedAt: Date.now(),
                }
              : state.currentLayout,
          };
        }),

      removeWidget: (id) =>
        set((state) => ({
          widgets: state.widgets.filter((w) => w.id !== id),
          layouts: state.layouts.map((layout) => ({
            ...layout,
            widgets: layout.widgets.filter((w) => w.id !== id),
            updatedAt: Date.now(),
          })),
          currentLayout: state.currentLayout
            ? {
                ...state.currentLayout,
                widgets: state.currentLayout.widgets.filter((w) => w.id !== id),
                updatedAt: Date.now(),
              }
            : state.currentLayout,
        })),

      updateWidget: (id, updates) =>
        set((state) => ({
          widgets: state.widgets.map((w) => (w.id === id ? { ...w, ...updates } : w)),
          layouts: state.layouts.map((layout) => ({
            ...layout,
            widgets: layout.widgets.map((w) => (w.id === id ? { ...w, ...updates } : w)),
            updatedAt: Date.now(),
          })),
          currentLayout: state.currentLayout
            ? {
                ...state.currentLayout,
                widgets: state.currentLayout.widgets.map((w) =>
                  w.id === id ? { ...w, ...updates } : w
                ),
                updatedAt: Date.now(),
              }
            : state.currentLayout,
        })),

      updateWidgetLayout: (id, layout) =>
        set((state) => ({
          widgets: state.widgets.map((w) =>
            w.id === id ? { ...w, ...layout } : w
          ),
          layouts: state.layouts.map((dashboardLayout) => ({
            ...dashboardLayout,
            widgets: dashboardLayout.widgets.map((w) =>
              w.id === id ? { ...w, ...layout } : w
            ),
            updatedAt: Date.now(),
          })),
          currentLayout: state.currentLayout
            ? {
                ...state.currentLayout,
                widgets: state.currentLayout.widgets.map((w) =>
                  w.id === id ? { ...w, ...layout } : w
                ),
                updatedAt: Date.now(),
              }
            : state.currentLayout,
        })),

      setCurrentLayout: (layoutId) =>
        set((state) => {
          const layout = state.layouts.find((l) => l.id === layoutId);
          return {
            currentLayout: layout || state.layouts[0],
            widgets: layout?.widgets || [],
          };
        }),

      createLayout: (name) =>
        set((state) => {
          const newLayout: DashboardLayout = {
            id: generateId(),
            name,
            widgets: [],
            createdAt: Date.now(),
            updatedAt: Date.now(),
          };
          return {
            layouts: [...state.layouts, newLayout],
          };
        }),

      deleteLayout: (id) =>
        set((state) => {
          const layouts = state.layouts.filter((l) => l.id !== id);
          const currentLayout =
            state.currentLayout?.id === id ? layouts[0] : state.currentLayout;
          return {
            layouts,
            currentLayout,
            widgets: currentLayout?.widgets || [],
          };
        }),
    }),
    {
      name: 'dashboard-storage',
      onRehydrateStorage: () => (state) => {
        if (state && !state.currentLayout && state.layouts.length > 0) {
          state.setCurrentLayout(state.layouts[0].id);
        }
      },
    }
  )
);

export default useDashboardStore;

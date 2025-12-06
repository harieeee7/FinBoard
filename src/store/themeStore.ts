import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ThemeState, ThemeMode } from '../types';

const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      mode: 'light',
      
      toggleTheme: () =>
        set((state) => {
          const newMode: ThemeMode = state.mode === 'light' ? 'dark' : 'light';
          if (newMode === 'dark') {
            document.documentElement.classList.add('dark');
          } else {
            document.documentElement.classList.remove('dark');
          }
          return { mode: newMode };
        }),
      
      setTheme: (mode: ThemeMode) =>
        set(() => {
          if (mode === 'dark') {
            document.documentElement.classList.add('dark');
          } else {
            document.documentElement.classList.remove('dark');
          }
          return { mode };
        }),
    }),
    {
      name: 'theme-storage',
      onRehydrateStorage: () => (state) => {
        if (state) {
          if (state.mode === 'dark') {
            document.documentElement.classList.add('dark');
          } else {
            document.documentElement.classList.remove('dark');
          }
        }
      },
    }
  )
);

export default useThemeStore;

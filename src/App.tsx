import { useEffect } from 'react';
import Header from './components/Header';
import Dashboard from './components/layout/DashboardGrid';
import useDashboardStore from './store/dashboardStore';
// Theme store is used by Header and initialized in main.tsx

function App() {
  const { currentLayout, setCurrentLayout, layouts } = useDashboardStore();
  // theme store is initialized via themeStore and main.tsx; no local reads needed

  useEffect(() => {
    // Initialize current layout if not set
    if (!currentLayout && layouts.length > 0) {
      setCurrentLayout(layouts[0].id);
    }
  }, []);

  // Theme syncing handled in theme store and pre-render initializer

  return (
    <div className="min-h-screen bg-sky-50 dark:bg-slate-900 text-gray-900 dark:text-white">
      <Header />
      <main className="h-[calc(100vh-73px)]">
        <Dashboard />
      </main>
    </div>
  );
}

export default App;

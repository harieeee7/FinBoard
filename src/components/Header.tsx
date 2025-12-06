import React, { useState } from 'react';
import { Moon, Sun, Settings, TrendingUp } from 'lucide-react';
import useThemeStore from '../store/themeStore';
import { SettingsModal } from './modals/SettingsModal';

const Header: React.FC = () => {
  const { mode, toggleTheme } = useThemeStore();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <>
      <header className="bg-gradient-to-r from-sky-100 via-cyan-50 to-sky-100 dark:from-gray-900 dark:via-slate-900 dark:to-gray-900 border-b border-sky-200 dark:border-gray-700 shadow-lg">
        <div className="px-6 py-8">
          <div className="flex items-center justify-between">
            {/* Logo and Brand */}
            <div className="flex items-center gap-5 ml-12">
              <div className="relative flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-br from-sky-400 via-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-xl">
                  <TrendingUp className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
              </div>
              <div className="flex flex-col">
                <h1 className="text-3xl font-semibold tracking-normal bg-gradient-to-r from-sky-700 via-cyan-600 to-blue-700 dark:from-sky-300 dark:via-cyan-200 dark:to-blue-300 bg-clip-text text-transparent leading-snug">
                  FinBoard
                </h1>
                <p className="text-sm text-sky-700 dark:text-sky-400 font-medium tracking-wide mt-1">
                  Financial Dashboard
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="group p-2.5 rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200"
                title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}
              >
                {mode === 'light' ? (
                  <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:rotate-12 transition-transform duration-200" />
                ) : (
                  <Sun className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:rotate-90 transition-transform duration-200" />
                )}
              </button>

              {/* Mode badge for quick verification */}
              <span className="ml-2 text-xs px-2 py-1 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700">
                {mode === 'dark' ? 'Dark' : 'Light'}
              </span>

              {/* Settings */}
              <button
                onClick={() => setIsSettingsOpen(true)}
                className="group p-2.5 rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200"
                title="Settings"
              >
                <Settings className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:rotate-90 transition-transform duration-200" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </>
  );
};

export default Header;

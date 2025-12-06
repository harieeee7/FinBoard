import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Ensure dark class is applied before first paint based on persisted theme
try {
  const raw = localStorage.getItem('theme-storage');
  if (raw) {
    const parsed = JSON.parse(raw);
    const mode = parsed?.state?.mode ?? 'light';
    document.documentElement.classList.toggle('dark', mode === 'dark');
  }
} catch {}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

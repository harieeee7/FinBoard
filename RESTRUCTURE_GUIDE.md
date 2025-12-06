# 📂 FinBoard - Improved Project Structure

## 🎯 Project Restructuring Complete

This document outlines the improved folder structure for better organization, scalability, and maintainability.

---

## 📁 New Folder Structure

```
src/
├── components/
│   ├── layout/
│   │   └── DashboardGrid.tsx          # Main dashboard grid layout
│   ├── widgets/
│   │   ├── StockPriceWidget/
│   │   │   ├── StockPriceWidget.tsx   # Stock price widget component
│   │   │   └── index.ts               # Widget export
│   │   └── index.ts                   # All widgets export
│   ├── modals/
│   │   ├── AddWidgetModal.tsx         # Add widget modal
│   │   └── SettingsModal.tsx          # Settings modal
│   ├── ui/
│   │   ├── Button.tsx                 # Reusable button component
│   │   ├── Input.tsx                  # Reusable input component
│   │   ├── Card.tsx                   # Reusable card component
│   │   ├── Loader.tsx                 # Loading spinner component
│   │   └── index.ts                   # UI components export
│   ├── WidgetContainer.tsx            # Widget wrapper component
│   └── Header.tsx                     # App header
│
├── hooks/
│   ├── useFetch.ts                    # Custom fetch hook
│   └── useLocalStorage.ts             # LocalStorage hook
│
├── services/
│   ├── api/
│   │   ├── httpClient.ts              # HTTP client with rate limiting & caching
│   │   ├── alphaVantage.ts            # Alpha Vantage API service
│   │   └── finnhub.ts                 # Finnhub API service
│   ├── cacheService.ts                # Cache management service
│   └── rateLimiter.ts                 # API rate limiter
│
├── store/
│   ├── dashboardStore.ts              # Dashboard state (Zustand)
│   ├── apiStore.ts                    # API configuration state
│   └── themeStore.ts                  # Theme state
│
├── utils/
│   ├── formatters.ts                  # Number/date formatting utilities
│   ├── storage.ts                     # LocalStorage utility class
│   ├── helpers.ts                     # Helper functions (debounce, throttle, etc.)
│   └── constants.ts                   # App constants
│
├── types/
│   ├── widget.ts                      # Widget-related types
│   ├── api.ts                         # API-related types
│   ├── layout.ts                      # Layout & dashboard types
│   ├── theme.ts                       # Theme types
│   └── index.ts                       # Re-export all types
│
├── App.tsx                            # Root component
├── main.tsx                           # Entry point
└── index.css                          # Global styles
```

---

## 🔄 Migration Guide

### Import Changes

#### **Before:**
```typescript
import { Widget, StockQuote } from '../types';
import APIService from '../services/apiService';
import { AlphaVantageService } from '../services/financialServices';
```

#### **After:**
```typescript
import type { Widget, StockQuote } from '../types';
import { HttpClient } from '../services/api/httpClient';
import { AlphaVantageService } from '../services/api/alphaVantage';
```

---

## 📦 New Utilities Available

### 1. **Formatters** (`utils/formatters.ts`)
```typescript
import { formatCurrency, formatPercentage, formatNumber, formatDate, formatTimeAgo } from '../utils/formatters';

formatCurrency(1234.56);           // "$1,234.56"
formatPercentage(5.67);            // "5.67%"
formatNumber(1500000);             // "1.50M"
formatDate(Date.now());            // "Dec 5, 2025"
formatTimeAgo(Date.now() - 3600000); // "1h ago"
```

### 2. **Storage** (`utils/storage.ts`)
```typescript
import { Storage } from '../utils/storage';

Storage.set('key', { value: 123 });
const data = Storage.get<{ value: number }>('key');
Storage.remove('key');
Storage.clear();
```

### 3. **Helpers** (`utils/helpers.ts`)
```typescript
import { generateId, debounce, throttle, deepClone, isEmpty, clamp, sleep } from '../utils/helpers';

const id = generateId();
const debouncedFn = debounce(myFunction, 300);
const throttledFn = throttle(myFunction, 1000);
const copy = deepClone(myObject);
```

### 4. **Constants** (`utils/constants.ts`)
```typescript
import { API_CONSTANTS, WIDGET_CONSTANTS, GRID_CONSTANTS, STORAGE_KEYS } from '../utils/constants';

console.log(API_CONSTANTS.ALPHA_VANTAGE.RATE_LIMIT);
console.log(WIDGET_CONSTANTS.DEFAULT_REFRESH_INTERVAL);
```

---

## 🎨 New UI Components

### **Button**
```typescript
import { Button } from '../components/ui';

<Button variant="primary" size="md" onClick={handleClick}>
  Click Me
</Button>
```

**Variants:** `primary`, `secondary`, `danger`, `ghost`  
**Sizes:** `sm`, `md`, `lg`

### **Input**
```typescript
import { Input } from '../components/ui';

<Input 
  label="API Key"
  placeholder="Enter your API key"
  error="Invalid key"
  helperText="Get your key from alphavantage.co"
/>
```

### **Card**
```typescript
import { Card } from '../components/ui';

<Card 
  gradient
  header={<h2>Title</h2>}
  footer={<p>Footer</p>}
>
  Content goes here
</Card>
```

### **Loader**
```typescript
import { Loader } from '../components/ui';

<Loader size="md" text="Loading..." fullScreen />
```

---

## 🪝 Custom Hooks

### **useFetch**
```typescript
import { useFetch } from '../hooks/useFetch';

const { data, error, isLoading, refetch } = useFetch<StockQuote>(
  'https://api.example.com/quote',
  { method: 'GET', enabled: true }
);
```

### **useLocalStorage**
```typescript
import { useLocalStorage } from '../hooks/useLocalStorage';

const [value, setValue, removeValue] = useLocalStorage('key', defaultValue);
```

---

## 🔧 Refactored Services

### **HTTP Client**
```typescript
import { HttpClient } from '../services/api/httpClient';
import type { APIConfig } from '../types/api';

const config: APIConfig = {
  provider: 'alphavantage',
  apiKey: 'YOUR_KEY',
  baseUrl: 'https://www.alphavantage.co/query',
  rateLimit: { requestsPerMinute: 5, requestsPerDay: 500 },
};

const client = new HttpClient(config);
const response = await client.get('/endpoint', { param: 'value' });
```

### **Alpha Vantage Service**
```typescript
import { AlphaVantageService } from '../services/api/alphaVantage';

const service = new AlphaVantageService('YOUR_API_KEY');
const quote = await service.getStockQuote('AAPL');
const data = await service.getIntradayData('AAPL', '5min');
const symbols = await service.searchSymbols('Apple');
```

### **Finnhub Service**
```typescript
import { FinnhubService } from '../services/api/finnhub';

const service = new FinnhubService('YOUR_API_KEY');
const quote = await service.getStockQuote('AAPL');
const profile = await service.getCompanyProfile('AAPL');
const news = await service.getMarketNews('general');
```

---

## 📊 Benefits of New Structure

### ✅ **Better Organization**
- Clear separation of concerns
- Easier to locate files
- Scalable architecture

### ✅ **Reusability**
- UI components can be reused across the app
- Custom hooks reduce code duplication
- Utility functions centralized

### ✅ **Type Safety**
- Types split by domain
- Easier to maintain type definitions
- Better IDE autocomplete

### ✅ **Maintainability**
- Services split by provider
- Cache and rate limiting separated
- Easier to test individual modules

### ✅ **Developer Experience**
- Faster navigation
- Consistent patterns
- Better code discoverability

---

## 🚀 Next Steps

1. **Update existing imports** to use new paths
2. **Replace inline styles** with UI components
3. **Use utility functions** for formatting
4. **Leverage custom hooks** for common patterns
5. **Add more widgets** in `components/widgets/`

---

## 📝 Notes

- All old files have been moved to new locations
- Import paths need to be updated in existing components
- The build will fail until all imports are corrected
- Types are re-exported from `types/index.ts` for backward compatibility

---

**Status:** ✅ Structure Created | ⏳ Imports Need Update | ⏳ Testing Required

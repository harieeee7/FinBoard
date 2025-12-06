# FinBoard - Financial Dashboard# React + TypeScript + Vite



A modern, customizable financial dashboard built with React, TypeScript, and TailwindCSS. Track stocks, market data, and financial metrics in real-time with a beautiful, responsive interface.This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.



## 🚀 FeaturesCurrently, two official plugins are available:



### Core Features- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh

- **Customizable Widgets**: Add, remove, and configure financial widgets- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

- **Drag & Drop Interface**: Rearrange widgets using intuitive drag-and-drop

- **Real-time Data**: Live financial data from multiple API providers## React Compiler

- **Multiple API Support**: Integrate with Alpha Vantage, Finnhub, and custom APIs

- **Dark/Light Theme**: Seamless theme switching with smooth transitionsThe React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile

- **State Persistence**: Your dashboard layout and settings are saved locally## Expanding the ESLint configuration



### Widget TypesIf you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

- 📈 **Stock Price Widget**: Real-time stock quotes with price changes

- 📊 **Market Overview**: General market trends and indices```js

- 💰 **Crypto Prices**: Cryptocurrency trackingexport default defineConfig([

- 🌐 **Forex Rates**: Foreign exchange data  globalIgnores(['dist']),

- 🏢 **Company Profiles**: Detailed company information  {

- 📰 **Market News**: Latest financial news and updates    files: ['**/*.{ts,tsx}'],

    extends: [

### Technical Highlights      // Other configs...

- **Modern Tech Stack**: React 18, TypeScript, Vite

- **State Management**: Zustand for efficient state handling      // Remove tseslint.configs.recommended and replace with this

- **API Integration**: Axios with built-in rate limiting and caching      tseslint.configs.recommendedTypeChecked,

- **Styling**: TailwindCSS for responsive, utility-first design      // Alternatively, use this for stricter rules

- **Charts**: Recharts for beautiful data visualizations      tseslint.configs.strictTypeChecked,

- **Grid System**: React Grid Layout for flexible dashboard layouts      // Optionally, add this for stylistic rules

      tseslint.configs.stylisticTypeChecked,

## 📋 Prerequisites

      // Other configs...

- Node.js 20.19+ or 22.12+    ],

- npm or yarn package manager    languageOptions: {

- API keys from supported providers (see API Setup section)      parserOptions: {

        project: ['./tsconfig.node.json', './tsconfig.app.json'],

## 🛠️ Installation        tsconfigRootDir: import.meta.dirname,

      },

### 1. Clone the repository      // other options...

    },

```bash  },

git clone <repository-url>])

cd finboard-app```

```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

### 2. Install dependencies

```js

```bash// eslint.config.js

npm installimport reactX from 'eslint-plugin-react-x'

```import reactDom from 'eslint-plugin-react-dom'



### 3. Set up API keysexport default defineConfig([

  globalIgnores(['dist']),

You'll need to obtain API keys from at least one provider:  {

    files: ['**/*.{ts,tsx}'],

#### Alpha Vantage (Recommended for stocks)    extends: [

1. Visit [Alpha Vantage](https://www.alphavantage.co/support/#api-key)      // Other configs...

2. Sign up for a free API key      // Enable lint rules for React

3. Limits: 5 requests/minute, 500 requests/day      reactX.configs['recommended-typescript'],

      // Enable lint rules for React DOM

#### Finnhub (Recommended for real-time data)      reactDom.configs.recommended,

1. Visit [Finnhub](https://finnhub.io/register)    ],

2. Sign up and get your API key    languageOptions: {

3. Limits: 60 requests/minute, 10,000 requests/day (free tier)      parserOptions: {

        project: ['./tsconfig.node.json', './tsconfig.app.json'],

### 4. Configure API keys in the app        tsconfigRootDir: import.meta.dirname,

      },

After starting the application:      // other options...

1. Click the Settings icon in the header    },

2. Navigate to API Configuration  },

3. Enter your API keys for each provider])

4. Save the configuration```


## 🚀 Running the Application

### Development Mode

```bash
npm run dev
```

The application will start at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
finboard-app/
├── src/
│   ├── components/           # React components
│   │   ├── widgets/         # Widget components
│   │   ├── Dashboard.tsx    # Main dashboard layout
│   │   ├── Header.tsx       # App header with theme toggle
│   │   └── WidgetContainer.tsx  # Base widget wrapper
│   ├── store/               # Zustand state management
│   │   ├── dashboardStore.ts   # Dashboard state
│   │   ├── apiStore.ts         # API configuration
│   │   └── themeStore.ts       # Theme state
│   ├── services/            # API services
│   │   ├── apiService.ts       # Base API service with rate limiting
│   │   └── financialServices.ts # Financial data services
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # App entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── package.json
├── tailwind.config.js       # TailwindCSS configuration
├── tsconfig.json            # TypeScript configuration
└── vite.config.ts           # Vite configuration
```

## 🎨 Usage Guide

### Adding a Widget

1. Click the "Add Widget" button in the dashboard
2. Select the widget type (Stock Price, Market Overview, etc.)
3. Configure the widget:
   - Set a custom title and description
   - Choose the API provider
   - Enter the API endpoint or symbol
   - Set data format (currency, percentage, etc.)
   - Configure refresh interval
4. Click "Add" to place it on your dashboard

### Customizing Widgets

- **Drag**: Click and drag the widget header to reposition
- **Resize**: Drag the bottom-right corner to resize
- **Refresh**: Click the refresh icon to update data
- **Settings**: Click the settings icon to modify configuration
- **Remove**: Click the X icon to delete the widget

### Theme Switching

Click the moon/sun icon in the header to toggle between light and dark modes. Your preference is saved automatically.

## 🔧 Configuration

### API Rate Limiting

The application includes built-in rate limiting to prevent exceeding API quotas:

- **Request queuing**: Automatic request scheduling
- **Cache management**: 1-minute cache for API responses
- **Error handling**: Graceful degradation when limits are reached

### Widget Refresh Intervals

Configure automatic refresh for each widget:
- Minimum: 60 seconds (to respect rate limits)
- Maximum: 1 hour
- Default: No auto-refresh (manual only)

## 🎯 Best Practices

1. **API Key Security**: Never commit API keys to version control
2. **Rate Limits**: Monitor your API usage to avoid hitting limits
3. **Caching**: Enable caching to reduce unnecessary API calls
4. **Error Handling**: The app displays clear error messages for debugging
5. **Performance**: Limit the number of widgets to maintain smooth performance

## 🐛 Troubleshooting

### Common Issues

**API Rate Limit Exceeded**
- Solution: Wait for the limit to reset or upgrade your API plan
- The app displays remaining requests in the settings

**CORS Errors**
- Some APIs may not support direct browser requests
- Consider using a backend proxy for production deployments

**Widget Not Loading**
- Verify your API key is correctly configured
- Check the browser console for detailed error messages
- Ensure the symbol/endpoint is valid

**Theme Not Persisting**
- Clear browser localStorage and reload
- Check browser console for storage errors

## 🚀 Advanced Features

### Custom API Endpoints

You can integrate custom financial APIs:

1. Add a new API configuration in Settings
2. Set the base URL and authentication method
3. Configure rate limits appropriately
4. Create custom data mappers for different response formats

### Dashboard Templates

Create and save multiple dashboard layouts:

1. Configure your widgets and layout
2. Save the current layout with a name
3. Switch between saved layouts instantly

## 📊 Supported Data Formats

- **Currency**: USD, EUR, GBP, etc.
- **Percentage**: Growth rates, changes
- **Numbers**: Volume, market cap
- **Text**: Company names, descriptions

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [Alpha Vantage](https://www.alphavantage.co/) for financial data APIs
- [Finnhub](https://finnhub.io/) for real-time market data
- [Recharts](https://recharts.org/) for chart components
- [Lucide React](https://lucide.dev/) for beautiful icons
- [TailwindCSS](https://tailwindcss.com/) for styling

## 📧 Support

For support, please open an issue in the GitHub repository or contact the development team.

---

**Built with ❤️ for the financial community**

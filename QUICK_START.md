# Quick Start Guide - FinBoard

## 🚀 Getting Started (5 Minutes)

### Step 1: Get Your API Keys (2 minutes)

You need at least one API key to see live data:

**Option A: Alpha Vantage (Recommended for beginners)**
1. Visit: https://www.alphavantage.co/support/#api-key
2. Enter your email
3. Click "GET FREE API KEY"
4. Copy the key (looks like: `YOUR_KEY_HERE`)

**Option B: Finnhub (For real-time data)**
1. Visit: https://finnhub.io/register
2. Sign up with email
3. Get your API key from dashboard
4. Copy the key

### Step 2: Configure the App (1 minute)

1. Start the dev server:
   ```bash
   npm run dev
   ```

2. Open browser: http://localhost:5173

3. Click the **Settings** icon (⚙️) in the top-right

4. Paste your API key:
   - For Alpha Vantage: paste in "Alpha Vantage" field
   - For Finnhub: paste in "Finnhub" field

5. Click **"Save Settings"**

### Step 3: Add Your First Widget (1 minute)

1. Click **"+ Add Widget"** button

2. Fill in the form:
   - **Widget Type**: Stock Price
   - **Title**: "Apple Stock" (or any name you want)
   - **Description**: "AAPL live price" (optional)
   - **API Provider**: Alpha Vantage (or Finnhub)
   - **Stock Symbol**: AAPL (or MSFT, GOOGL, TSLA, etc.)
   - **Auto-Refresh**: 300 (5 minutes - optional)

3. Click **"Add Widget"**

4. Watch your widget load with live stock data! 📈

### Step 4: Customize Your Dashboard (1 minute)

- **Move widgets**: Drag the widget header
- **Resize widgets**: Drag the bottom-right corner
- **Refresh data**: Click the refresh icon (🔄)
- **Remove widget**: Click the X icon
- **Toggle theme**: Click the moon/sun icon (🌙/☀️)

## 🎨 Features to Try

### Theme Switching
Click the moon (🌙) or sun (☀️) icon in the header to switch between light and dark modes.

### Add More Widgets
Try different stocks:
- MSFT (Microsoft)
- GOOGL (Google)
- TSLA (Tesla)
- AMZN (Amazon)
- NVDA (Nvidia)

### Auto-Refresh
Set refresh intervals on widgets:
- 60 = 1 minute
- 300 = 5 minutes
- 900 = 15 minutes

**Note**: Respect API rate limits! Alpha Vantage free tier = 5 requests/minute

## ⚠️ Troubleshooting

### "No API keys configured" warning
- Go to Settings (⚙️)
- Add at least one API key
- Save settings

### Widget shows "Error" or "Rate limit exceeded"
- You've hit the API limit
- Wait 1 minute (Alpha Vantage)
- Try using Finnhub instead (60 requests/min)

### Widget shows "Failed to load data"
- Check your API key is correct
- Verify the stock symbol exists
- Check browser console for details (F12)

### Nothing happens when I add widget
- Make sure you configured an API key first
- Check that you selected the same provider as your configured key

## 📊 Current Features

✅ Stock Price Widget - Real-time quotes with price changes
✅ Drag & Drop - Reposition widgets
✅ Resize - Flexible widget sizing
✅ Dark/Light Theme - Toggle with one click
✅ Auto-Refresh - Automatic data updates
✅ API Management - Multiple provider support
✅ Rate Limiting - Built-in protection
✅ Caching - Reduces API calls

## 🔜 Coming Soon (Easy to Add)

- 📈 Chart Widget - Price history graphs
- 📰 News Widget - Latest market news
- 💰 Crypto Widget - Bitcoin, Ethereum prices
- 🌍 Forex Widget - Currency exchange rates
- 🏢 Company Profile - Detailed company info

## 💡 Tips

1. **Start with 1-2 widgets** to understand the interface
2. **Use auto-refresh wisely** - Keep it ≥ 60 seconds
3. **Try both themes** - Dark mode is easier on the eyes
4. **Organize by importance** - Place frequently checked stocks at the top
5. **Check API limits** - In Settings, you can see rate limits

## 🆘 Need Help?

Check the main README.md for:
- Detailed API setup
- Architecture overview
- Advanced configuration
- Development guide

---

**Pro Tip**: Get both API keys (Alpha Vantage + Finnhub) for more flexibility and higher rate limits!

import APIService from './apiService';
import type { StockQuote, ChartData, CompanyProfile } from '../types';

export class AlphaVantageService extends APIService {
  async getStockQuote(symbol: string): Promise<StockQuote | null> {
    try {
      const response = await this.request<any>('', {
        function: 'GLOBAL_QUOTE',
        symbol: symbol.toUpperCase(),
      });

      if (response.error || !response.data['Global Quote']) {
        throw new Error(response.error || 'Invalid response from API');
      }

      const quote = response.data['Global Quote'];
      return {
        symbol: quote['01. symbol'],
        price: parseFloat(quote['05. price']),
        change: parseFloat(quote['09. change']),
        changePercent: parseFloat(quote['10. change percent'].replace('%', '')),
        volume: parseInt(quote['06. volume']),
        high: parseFloat(quote['03. high']),
        low: parseFloat(quote['04. low']),
        open: parseFloat(quote['02. open']),
        previousClose: parseFloat(quote['08. previous close']),
      };
    } catch (error: any) {
      console.error('Error fetching stock quote:', error);
      return null;
    }
  }

  async getIntradayData(symbol: string, interval: '1min' | '5min' | '15min' | '30min' | '60min' = '5min'): Promise<ChartData[]> {
    try {
      const response = await this.request<any>('', {
        function: 'TIME_SERIES_INTRADAY',
        symbol: symbol.toUpperCase(),
        interval,
      });

      if (response.error) {
        throw new Error(response.error);
      }

      const timeSeries = response.data[`Time Series (${interval})`];
      if (!timeSeries) {
        return [];
      }

      return Object.entries(timeSeries)
        .map(([timestamp, data]: [string, any]) => ({
          timestamp: new Date(timestamp).getTime(),
          value: parseFloat(data['4. close']),
          volume: parseInt(data['5. volume']),
        }))
        .reverse();
    } catch (error) {
      console.error('Error fetching intraday data:', error);
      return [];
    }
  }

  async searchSymbols(keywords: string): Promise<Array<{ symbol: string; name: string }>> {
    try {
      const response = await this.request<any>('', {
        function: 'SYMBOL_SEARCH',
        keywords,
      });

      if (response.error || !response.data.bestMatches) {
        return [];
      }

      return response.data.bestMatches.map((match: any) => ({
        symbol: match['1. symbol'],
        name: match['2. name'],
      }));
    } catch (error) {
      console.error('Error searching symbols:', error);
      return [];
    }
  }
}

export class FinnhubService extends APIService {
  async getStockQuote(symbol: string): Promise<StockQuote | null> {
    try {
      const [quoteResponse, profileResponse] = await Promise.all([
        this.request<any>('/quote', { symbol: symbol.toUpperCase() }),
        this.request<any>('/stock/profile2', { symbol: symbol.toUpperCase() }),
      ]);

      if (quoteResponse.error || !quoteResponse.data.c) {
        throw new Error(quoteResponse.error || 'Invalid response from API');
      }

      const quote = quoteResponse.data;
      const profile = profileResponse.data;

      return {
        symbol: symbol.toUpperCase(),
        price: quote.c,
        change: quote.d,
        changePercent: quote.dp,
        volume: 0,
        high: quote.h,
        low: quote.l,
        open: quote.o,
        previousClose: quote.pc,
        marketCap: profile?.marketCapitalization,
      };
    } catch (error) {
      console.error('Error fetching stock quote:', error);
      return null;
    }
  }

  async getCompanyProfile(symbol: string): Promise<CompanyProfile | null> {
    try {
      const response = await this.request<any>('/stock/profile2', {
        symbol: symbol.toUpperCase(),
      });

      if (response.error || !response.data) {
        throw new Error(response.error || 'Company not found');
      }

      const data = response.data;
      return {
        symbol: symbol.toUpperCase(),
        name: data.name,
        description: data.description || '',
        sector: data.finnhubIndustry || '',
        industry: data.finnhubIndustry || '',
        website: data.weburl || '',
        marketCap: data.marketCapitalization,
      };
    } catch (error) {
      console.error('Error fetching company profile:', error);
      return null;
    }
  }

  async getMarketNews(category: string = 'general'): Promise<any[]> {
    try {
      const response = await this.request<any>('/news', {
        category,
      });

      if (response.error) {
        return [];
      }

      return response.data || [];
    } catch (error) {
      console.error('Error fetching market news:', error);
      return [];
    }
  }
}

export default { AlphaVantageService, FinnhubService };

// Additional providers
export class TwelveDataService extends APIService {
  async getStockQuote(symbol: string): Promise<StockQuote | null> {
    try {
      const response = await this.request<any>('/quote', { symbol: symbol.toUpperCase() });
      if (response.error || !response.data || response.data.status === 'error') {
        throw new Error(response.error || response.data?.message || 'Invalid response from API');
      }
      const d = response.data;
      return {
        symbol: d.symbol,
        price: parseFloat(d.price),
        change: parseFloat(d.change),
        changePercent: parseFloat(d.percent_change),
        open: parseFloat(d.open),
        high: parseFloat(d.high),
        low: parseFloat(d.low),
        previousClose: parseFloat(d.previous_close),
        volume: d.volume ? parseInt(d.volume) : 0,
      };
    } catch (error) {
      console.error('Error fetching TwelveData quote:', error);
      return null;
    }
  }
}

export class FMPService extends APIService {
  async getStockQuote(symbol: string): Promise<StockQuote | null> {
    try {
      const response = await this.request<any>(`/quote/${symbol.toUpperCase()}`);
      if (response.error || !Array.isArray(response.data) || response.data.length === 0) {
        throw new Error(response.error || 'Invalid response from API');
      }
      const q = response.data[0];
      return {
        symbol: q.symbol,
        price: q.price,
        change: q.change,
        changePercent: q.changesPercentage,
        open: q.open,
        high: q.dayHigh,
        low: q.dayLow,
        previousClose: q.previousClose,
        volume: q.volume || 0,
        marketCap: q.marketCap,
      };
    } catch (error) {
      console.error('Error fetching FMP quote:', error);
      return null;
    }
  }
}

// Additional stock providers
export class IEXCloudService extends APIService {
  async getStockQuote(symbol: string): Promise<StockQuote | null> {
    try {
      const response = await this.request<any>(`/stock/${symbol.toUpperCase()}/quote`, { token: (this as any).config?.apiKey });
      if (response.error || !response.data || !response.data.latestPrice) {
        throw new Error(response.error || 'Invalid response from API');
      }
      const d = response.data;
      return {
        symbol: d.symbol,
        price: d.latestPrice,
        change: d.change,
        changePercent: d.changePercent * 100,
        open: d.open,
        high: d.high,
        low: d.low,
        previousClose: d.previousClose,
        volume: d.latestVolume || 0,
        marketCap: d.marketCap,
      };
    } catch (error) {
      console.error('Error fetching IEX quote:', error);
      return null;
    }
  }
}

export class PolygonService extends APIService {
  async getStockQuote(symbol: string): Promise<StockQuote | null> {
    try {
      const response = await this.request<any>(`/v3/reference/tickers/${symbol.toUpperCase()}`);
      if (response.error || !response.data) {
        throw new Error(response.error || 'Invalid response from API');
      }
      const t = response.data?.results?.[0];
      if (!t) return null;
      return {
        symbol: t.ticker,
        price: t.last_quote?.p || t.last_trade?.p || 0,
        change: 0,
        changePercent: 0,
        open: t.day?.o || 0,
        high: t.day?.h || 0,
        low: t.day?.l || 0,
        previousClose: t.prev_day?.c || 0,
        volume: t.day?.v || 0,
        marketCap: t.market_cap || undefined,
      } as StockQuote;
    } catch (error) {
      console.error('Error fetching Polygon ticker:', error);
      return null;
    }
  }
}

export class MarketStackService extends APIService {
  async getStockQuote(symbol: string): Promise<StockQuote | null> {
    try {
      const response = await this.request<any>(`/eod`, { symbols: symbol.toUpperCase(), limit: 1 });
      if (response.error || !response.data || !response.data.data || response.data.data.length === 0) {
        throw new Error(response.error || 'Invalid response from API');
      }
      const d = response.data.data[0];
      return {
        symbol: symbol.toUpperCase(),
        price: d.close,
        change: d.close - d.open,
        changePercent: ((d.close - d.open) / d.open) * 100,
        open: d.open,
        high: d.high,
        low: d.low,
        previousClose: d.close,
        volume: d.volume || 0,
      };
    } catch (error) {
      console.error('Error fetching MarketStack EOD:', error);
      return null;
    }
  }
}

export class TiingoService extends APIService {
  async getStockQuote(symbol: string): Promise<StockQuote | null> {
    try {
      const response = await this.request<any>(`/tiingo/daily/${symbol.toUpperCase()}/prices`);
      if (response.error || !Array.isArray(response.data) || response.data.length === 0) {
        throw new Error(response.error || 'Invalid response from API');
      }
      const d = response.data[0];
      return {
        symbol: symbol.toUpperCase(),
        price: d.close,
        change: d.close - d.open,
        changePercent: ((d.close - d.open) / d.open) * 100,
        open: d.open,
        high: d.high,
        low: d.low,
        previousClose: d.prevClose || d.close,
        volume: d.volume || 0,
      };
    } catch (error) {
      console.error('Error fetching Tiingo price:', error);
      return null;
    }
  }
}

// Crypto provider example (Binance)
export class BinanceService extends APIService {
  async getCryptoPrice(symbol: string): Promise<{ symbol: string; price: number } | null> {
    try {
      const pair = `${symbol.toUpperCase()}USDT`;
      const response = await this.request<any>(`/api/v3/ticker/price`, { symbol: pair });
      if (response.error || !response.data || !response.data.price) {
        throw new Error(response.error || 'Invalid response from API');
      }
      return { symbol, price: parseFloat(response.data.price) };
    } catch (error) {
      console.error('Error fetching Binance price:', error);
      return null;
    }
  }
}

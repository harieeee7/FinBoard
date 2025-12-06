import { HttpClient } from './httpClient';
import type { StockQuote, ChartData } from '../../types';
import type { APIConfig } from '../../types/api';

/**
 * Alpha Vantage API Service for stock market data
 */
export class AlphaVantageService {
  private httpClient: HttpClient;

  constructor(apiKey: string) {
    const config: APIConfig = {
      provider: 'alphavantage',
      apiKey,
      baseUrl: 'https://www.alphavantage.co/query',
      rateLimit: {
        requestsPerMinute: 5,
        requestsPerDay: 500,
      },
    };
    this.httpClient = new HttpClient(config);
  }

  /**
   * Get stock quote for a symbol
   */
  async getStockQuote(symbol: string): Promise<StockQuote | null> {
    try {
      const response = await this.httpClient.get<any>('', {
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

  /**
   * Get intraday price data
   */
  async getIntradayData(
    symbol: string,
    interval: '1min' | '5min' | '15min' | '30min' | '60min' = '5min'
  ): Promise<ChartData[]> {
    try {
      const response = await this.httpClient.get<any>('', {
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

  /**
   * Search for symbols by keywords
   */
  async searchSymbols(keywords: string): Promise<Array<{ symbol: string; name: string }>> {
    try {
      const response = await this.httpClient.get<any>('', {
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

  /**
   * Clear cache
   */
  clearCache() {
    this.httpClient.clearCache();
  }

  /**
   * Get remaining API requests
   */
  getRemainingRequests() {
    return this.httpClient.getRemainingRequests();
  }
}

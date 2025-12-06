import { HttpClient } from './httpClient';
import type { StockQuote, CompanyProfile, NewsItem } from '../../types';
import type { APIConfig } from '../../types/api';

/**
 * Finnhub API Service for real-time financial data
 */
export class FinnhubService {
  private httpClient: HttpClient;

  constructor(apiKey: string) {
    const config: APIConfig = {
      provider: 'finnhub',
      apiKey,
      baseUrl: 'https://finnhub.io/api/v1',
      rateLimit: {
        requestsPerMinute: 60,
        requestsPerDay: 10000,
      },
    };
    this.httpClient = new HttpClient(config);
  }

  /**
   * Get stock quote for a symbol
   */
  async getStockQuote(symbol: string): Promise<StockQuote | null> {
    try {
      const [quoteResponse, profileResponse] = await Promise.all([
        this.httpClient.get<any>('/quote', { symbol: symbol.toUpperCase() }),
        this.httpClient.get<any>('/stock/profile2', { symbol: symbol.toUpperCase() }),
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

  /**
   * Get company profile
   */
  async getCompanyProfile(symbol: string): Promise<CompanyProfile | null> {
    try {
      const response = await this.httpClient.get<any>('/stock/profile2', {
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

  /**
   * Get market news
   */
  async getMarketNews(category: string = 'general'): Promise<NewsItem[]> {
    try {
      const response = await this.httpClient.get<any>('/news', {
        category,
      });

      if (response.error) {
        return [];
      }

      const news = response.data || [];
      return news.map((item: any) => ({
        id: item.id?.toString() || Math.random().toString(36),
        title: item.headline,
        source: item.source,
        url: item.url,
        publishedAt: item.datetime * 1000,
        summary: item.summary,
        sentiment: item.sentiment as 'positive' | 'negative' | 'neutral',
      }));
    } catch (error) {
      console.error('Error fetching market news:', error);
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

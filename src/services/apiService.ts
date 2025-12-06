import axios, { type AxiosInstance } from 'axios';
import type { APIConfig, APIResponse } from '../types';

class RateLimiter {
  private requestTimestamps: number[] = [];
  private dailyRequestCount = 0;
  private lastResetDate = new Date().getDate();
  private requestsPerMinute: number;
  private requestsPerDay: number;

  constructor(requestsPerMinute: number, requestsPerDay: number) {
    this.requestsPerMinute = requestsPerMinute;
    this.requestsPerDay = requestsPerDay;
  }

  async checkLimit(): Promise<boolean> {
    const now = Date.now();
    const currentDate = new Date().getDate();

    // Reset daily counter if it's a new day
    if (currentDate !== this.lastResetDate) {
      this.dailyRequestCount = 0;
      this.lastResetDate = currentDate;
    }

    // Check daily limit
    if (this.dailyRequestCount >= this.requestsPerDay) {
      throw new Error('Daily API request limit reached. Please try again tomorrow.');
    }

    // Remove timestamps older than 1 minute
    this.requestTimestamps = this.requestTimestamps.filter(
      (timestamp) => now - timestamp < 60000
    );

    // Check per-minute limit
    if (this.requestTimestamps.length >= this.requestsPerMinute) {
      const oldestTimestamp = this.requestTimestamps[0];
      const waitTime = 60000 - (now - oldestTimestamp);
      
      if (waitTime > 0) {
        throw new Error(
          `Rate limit exceeded. Please wait ${Math.ceil(waitTime / 1000)} seconds.`
        );
      }
    }

    this.requestTimestamps.push(now);
    this.dailyRequestCount++;
    return true;
  }

  getRemainingRequests(): { perMinute: number; perDay: number } {
    const now = Date.now();
    const recentRequests = this.requestTimestamps.filter(
      (timestamp) => now - timestamp < 60000
    ).length;

    return {
      perMinute: this.requestsPerMinute - recentRequests,
      perDay: this.requestsPerDay - this.dailyRequestCount,
    };
  }
}

class APIService {
  private axiosInstance: AxiosInstance;
  private rateLimiter: RateLimiter;
  private cache: Map<string, { data: any; timestamp: number }> = new Map();
  private cacheTimeout = 60000; // 1 minute cache
  private config: APIConfig;

  constructor(config: APIConfig) {
    this.config = config;
    this.axiosInstance = axios.create({
      baseURL: config.baseUrl,
      timeout: 10000,
    });

    this.rateLimiter = new RateLimiter(
      config.rateLimit.requestsPerMinute,
      config.rateLimit.requestsPerDay
    );
  }

  private getCacheKey(endpoint: string, params?: Record<string, any>): string {
    return `${endpoint}_${JSON.stringify(params || {})}`;
  }

  private getFromCache(key: string): any | null {
    const cached = this.cache.get(key);
    if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
      return cached.data;
    }
    this.cache.delete(key);
    return null;
  }

  private setCache(key: string, data: any): void {
    this.cache.set(key, { data, timestamp: Date.now() });
  }

  async request<T = any>(
    endpoint: string,
    params?: Record<string, any>,
    useCache = true
  ): Promise<APIResponse<T>> {
    try {
      // Check cache first
      const cacheKey = this.getCacheKey(endpoint, params);
      if (useCache) {
        const cachedData = this.getFromCache(cacheKey);
        if (cachedData) {
          return {
            data: cachedData,
            timestamp: Date.now(),
          };
        }
      }

      // Check rate limit
      await this.rateLimiter.checkLimit();

      // Make request with configurable API key param name (default 'apikey')
      const keyParamName = (this.config as any).keyParamName || 'apikey';
      const requestParams = {
        ...params,
        // Add API key with configurable parameter name
        [keyParamName]: this.config.apiKey,
        // Cache-buster to encourage fresh data from providers during auto-refresh
        _ts: useCache ? undefined : Date.now(),
      } as Record<string, any>;

      const response = await this.axiosInstance.get<T>(endpoint, {
        params: requestParams,
      });

      // Cache successful response
      if (useCache) {
        this.setCache(cacheKey, response.data);
      }

      return {
        data: response.data,
        timestamp: Date.now(),
      };
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        return {
          data: null as any,
          error: error.response?.data?.message || error.message,
          timestamp: Date.now(),
        };
      }
      
      return {
        data: null as any,
        error: error.message || 'An unknown error occurred',
        timestamp: Date.now(),
      };
    }
  }

  getRemainingRequests() {
    return this.rateLimiter.getRemainingRequests();
  }

  clearCache() {
    this.cache.clear();
  }
}

export default APIService;

import axios, { type AxiosInstance } from 'axios';
import type { APIConfig, APIResponse } from '../../types';
import { RateLimiter } from '../rateLimiter';
import { CacheService } from '../cacheService';

/**
 * HTTP Client for making API requests with rate limiting and caching
 */
export class HttpClient {
  private axiosInstance: AxiosInstance;
  private rateLimiter: RateLimiter;
  private cacheService: CacheService;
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

    this.cacheService = new CacheService(60000); // 1 minute cache
  }

  /**
   * Make GET request with rate limiting and caching
   */
  async get<T = any>(
    endpoint: string,
    params?: Record<string, any>,
    useCache = true
  ): Promise<APIResponse<T>> {
    try {
      // Check cache first
      if (useCache) {
        const cachedData = this.cacheService.get(endpoint, params);
        if (cachedData) {
          return {
            data: cachedData,
            timestamp: Date.now(),
          };
        }
      }

      // Check rate limit
      await this.rateLimiter.checkLimit();

      // Make request
      const requestParams = {
        ...params,
        apikey: this.config.apiKey,
      };

      const response = await this.axiosInstance.get<T>(endpoint, {
        params: requestParams,
      });

      // Cache successful response
      if (useCache) {
        this.cacheService.set(endpoint, response.data, params);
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

  /**
   * Make POST request
   */
  async post<T = any>(
    endpoint: string,
    data?: any,
    params?: Record<string, any>
  ): Promise<APIResponse<T>> {
    try {
      await this.rateLimiter.checkLimit();

      const response = await this.axiosInstance.post<T>(endpoint, data, {
        params: {
          ...params,
          apikey: this.config.apiKey,
        },
      });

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

  /**
   * Get remaining API requests
   */
  getRemainingRequests() {
    return this.rateLimiter.getRemainingRequests();
  }

  /**
   * Clear cache
   */
  clearCache() {
    this.cacheService.clear();
  }
}

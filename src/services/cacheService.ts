/**
 * Cache Service for storing API responses
 */
export class CacheService {
  private cache: Map<string, { data: any; timestamp: number }> = new Map();
  private cacheTimeout: number;

  constructor(cacheTimeout: number = 60000) {
    this.cacheTimeout = cacheTimeout;
  }

  /**
   * Generate cache key from endpoint and params
   */
  private getCacheKey(endpoint: string, params?: Record<string, any>): string {
    return `${endpoint}_${JSON.stringify(params || {})}`;
  }

  /**
   * Get data from cache if not expired
   */
  get(endpoint: string, params?: Record<string, any>): any | null {
    const key = this.getCacheKey(endpoint, params);
    const cached = this.cache.get(key);
    
    if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
      return cached.data;
    }
    
    this.cache.delete(key);
    return null;
  }

  /**
   * Set data in cache
   */
  set(endpoint: string, data: any, params?: Record<string, any>): void {
    const key = this.getCacheKey(endpoint, params);
    this.cache.set(key, { data, timestamp: Date.now() });
  }

  /**
   * Clear specific cache entry
   */
  delete(endpoint: string, params?: Record<string, any>): void {
    const key = this.getCacheKey(endpoint, params);
    this.cache.delete(key);
  }

  /**
   * Clear all cache
   */
  clear(): void {
    this.cache.clear();
  }

  /**
   * Get cache size
   */
  size(): number {
    return this.cache.size;
  }

  /**
   * Check if cache has entry
   */
  has(endpoint: string, params?: Record<string, any>): boolean {
    const key = this.getCacheKey(endpoint, params);
    const cached = this.cache.get(key);
    
    if (!cached) return false;
    if (Date.now() - cached.timestamp >= this.cacheTimeout) {
      this.cache.delete(key);
      return false;
    }
    
    return true;
  }
}

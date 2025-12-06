/**
 * Rate Limiter for API requests
 */
export class RateLimiter {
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

  reset(): void {
    this.requestTimestamps = [];
    this.dailyRequestCount = 0;
    this.lastResetDate = new Date().getDate();
  }
}

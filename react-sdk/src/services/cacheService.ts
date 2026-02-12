import { CacheEntry } from '../types';

/**
 * In-memory cache for ads
 * Key format: `${slot}_${position}`
 */
class AdCacheService {
  private cache: Map<string, CacheEntry> = new Map();

  /**
   * Get cached ad data
   */
  get(slot: string, position: number): CacheEntry | null {
    const key = this.getKey(slot, position);
    return this.cache.get(key) || null;
  }

  /**
   * Set ad data in cache
   */
  set(slot: string, position: number, data: Omit<CacheEntry, 'timestamp'>): void {
    const key = this.getKey(slot, position);
    this.cache.set(key, {
      ...data,
      timestamp: Date.now(),
    });
  }

  /**
   * Check if ad is cached
   */
  has(slot: string, position: number): boolean {
    const key = this.getKey(slot, position);
    return this.cache.has(key);
  }

  /**
   * Clear all cache
   */
  clear(): void {
    this.cache.clear();
  }

  /**
   * Clear specific cache entry
   */
  clearEntry(slot: string, position: number): void {
    const key = this.getKey(slot, position);
    this.cache.delete(key);
  }

  /**
   * Generate cache key
   */
  private getKey(slot: string, position: number): string {
    return `${slot}_${position}`;
  }

  /**
   * Get cache size
   */
  size(): number {
    return this.cache.size;
  }
}

// Export singleton instance
export const adCacheService = new AdCacheService();

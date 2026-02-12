import { useMemo } from 'react';
import { adCacheService } from '../services/cacheService';
import { CacheEntry } from '../types';

export function useAdCache() {
  const cache = useMemo(() => adCacheService, []);

  return {
    get: (slot: string, position: number): CacheEntry | null => {
      return cache.get(slot, position);
    },
    set: (slot: string, position: number, data: Omit<CacheEntry, 'timestamp'>): void => {
      cache.set(slot, position, data);
    },
    has: (slot: string, position: number): boolean => {
      return cache.has(slot, position);
    },
    clear: () => {
      cache.clear();
    },
    clearEntry: (slot: string, position: number): void => {
      cache.clearEntry(slot, position);
    },
    size: () => {
      return cache.size();
    },
  };
}

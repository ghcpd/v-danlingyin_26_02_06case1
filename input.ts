// input.ts

export interface CacheOptions {
  ttl: number;
}

type CacheEntry<T> = {
  value: T;
  expiresAt: number;
};

const cacheStore = new Map<string, CacheEntry<unknown>>();

/**
 * Internal cache setter
 */
export function setCache<T>(
  key: string,
  value: T,
  options: CacheOptions
): void {
  const expiresAt = Date.now() + options.ttl;
  cacheStore.set(key, { value, expiresAt });
}

/**
 * Internal cache getter
 */
export function getCache<T>(key: string): T | null {
  const entry = cacheStore.get(key);
  if (!entry) return null;

  if (Date.now() > entry.expiresAt) {
    cacheStore.delete(key);
    return null;
  }

  return entry.value as T;
}

/**
 * Clears all cached data
 */
export function clearCache(): void {
  cacheStore.clear();
}
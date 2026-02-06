# Utility Library

This project provides a set of helper utilities used across the application.

## Installation

```bash
npm install utility-lib
```

## Cache API (undocumented in original README)

The package exports a small in-memory cache utility implemented in TypeScript. The following API is provided by the code in `input.ts`:

- `CacheOptions` (interface): configuration for cache entries (TTL in milliseconds).
- `setCache<T>(key: string, value: T, options: CacheOptions): void` — store a value under `key` with a time-to-live.
- `getCache<T>(key: string): T | null` — retrieve a cached value. Returns `null` if the key is not present or the entry has expired.
- `clearCache(): void` — remove all cached entries.

These functions are implemented in `input.ts` and were previously undocumented in this README.

### Usage example

```ts
import { setCache, getCache, clearCache } from './input';

// Set a value with a 1 second TTL (1000 ms)
setCache('user:123', { name: 'Alice' }, { ttl: 1000 });

// Read the value back (within TTL)
const user = getCache<{ name: string }>('user:123');
if (user) console.log(user.name);

// After TTL expires the value becomes null
setTimeout(() => {
  const expired = getCache('user:123'); // null
  console.log('expired:', expired);
}, 1500);

// Clear entire cache
clearCache();
```

### Important behaviors and parameters

- TTL (`CacheOptions.ttl`) is expressed in milliseconds and is added to `Date.now()` to compute expiration.
- `getCache` performs lazy expiration: expired entries are removed when accessed and `null` is returned.
- The cache uses a module-scoped `Map<string, CacheEntry<unknown>>` — it is in-memory only and not shared across processes.

If you need persistent or distributed caching, use a separate solution (Redis, memcached, etc.).

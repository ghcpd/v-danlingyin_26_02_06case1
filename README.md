# Utility Library

This project provides a set of helper utilities used across the application.

## Installation

```bash
npm install utility-lib
```

## Cache Utilities

This library provides a simple in-memory caching system to store and retrieve data with time-to-live (TTL) expiration.

### CacheOptions

An interface defining the options for cache entries.

**Properties:**
- `ttl` (number): The time-to-live in milliseconds for the cache entry.

### setCache

Sets a value in the cache with a specified key and TTL.

**Parameters:**
- `key` (string): The unique key for the cache entry.
- `value` (T): The value to store in the cache.
- `options` (CacheOptions): The cache options, including TTL.

**Example:**
```typescript
import { setCache } from 'utility-lib';

setCache('userData', { id: 1, name: 'John' }, { ttl: 60000 }); // Expires in 1 minute
```

### getCache

Retrieves a value from the cache by key. Returns null if the key does not exist or has expired.

**Parameters:**
- `key` (string): The key of the cache entry to retrieve.

**Returns:** The cached value of type T, or null if not found or expired.

**Example:**
```typescript
import { getCache } from 'utility-lib';

const userData = getCache<{ id: number; name: string }>('userData');
if (userData) {
  console.log(userData.name); // 'John'
} else {
  console.log('Cache miss or expired');
}
```

### clearCache

Clears all entries from the cache.

**Example:**
```typescript
import { clearCache } from 'utility-lib';

clearCache(); // All cached data is removed
```
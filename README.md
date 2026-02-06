# Utility Library

This project provides a set of helper utilities used across the application.

## Installation

```bash
npm install utility-lib
```

## Cache Module

The utility library includes a simple in-memory caching system with time-to-live (TTL) support.

### CacheOptions Interface

Configuration options for cache entries:

```typescript
interface CacheOptions {
  ttl: number; // Time-to-live in milliseconds
}
```

### Functions

#### `setCache<T>(key: string, value: T, options: CacheOptions): void`

Stores a value in the cache with an expiration time.

**Parameters:**
- `key` (string): The cache key to use for retrieval
- `value` (T): The value to cache
- `options` (CacheOptions): Cache configuration with TTL

**Example:**
```typescript
import { setCache } from 'utility-lib';

// Cache a user object for 5 minutes (300,000 ms)
setCache('user_data', { name: 'John', id: 123 }, { ttl: 300000 });
```

#### `getCache<T>(key: string): T | null`

Retrieves a value from the cache if it hasn't expired.

**Parameters:**
- `key` (string): The cache key to retrieve

**Return Value:**
- The cached value of type T, or `null` if the key doesn't exist or has expired

**Example:**
```typescript
import { getCache } from 'utility-lib';

const userData = getCache('user_data');
if (userData) {
  console.log('Cached user:', userData);
} else {
  console.log('Data not in cache or expired');
}
```

#### `clearCache(): void`

Removes all entries from the cache.

**Example:**
```typescript
import { clearCache } from 'utility-lib';

// Clear all cached data
clearCache();
```

### Complete Usage Example

```typescript
import { setCache, getCache, clearCache } from 'utility-lib';

// Store data with 10 second TTL
setCache('session_token', 'abc123xyz', { ttl: 10000 });

// Retrieve data
const token = getCache('session_token');
console.log(token); // 'abc123xyz'

// Wait more than 10 seconds...
setTimeout(() => {
  const expiredToken = getCache('session_token');
  console.log(expiredToken); // null
}, 11000);

// Clear all cache
clearCache();
```

## Features

- **Type-safe caching**: Generic type parameter ensures type safety
- **Automatic expiration**: Entries automatically expire after TTL
- **Simple API**: Three straightforward functions for all operations
- **In-memory storage**: Lightweight Map-based implementation
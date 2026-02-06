# Utility Library

This project provides a set of helper utilities used across the application, with a focus on **in-memory caching** functionality.

## Installation

```bash
npm install utility-lib
```

## Features

### Cache Management
A lightweight, in-memory cache system with automatic TTL (Time-To-Live) expiration. Perfect for storing temporary data that needs to be automatically cleaned up based on age.

## API Documentation

### `CacheOptions`

Configuration options for cache entries.

**Type Definition:**
```typescript
export interface CacheOptions {
  ttl: number;
}
```

**Properties:**
- `ttl` (number): Time-to-live in milliseconds. Specifies how long a cache entry should remain valid before expiration.

**Example:**
```typescript
const options: CacheOptions = { ttl: 60000 }; // 60 seconds
```

---

### `setCache<T>(key: string, value: T, options: CacheOptions): void`

Stores a value in the cache with an automatic expiration time.

**Parameters:**
- `key` (string): Unique identifier for the cached value
- `value` (T): The value to cache (can be any type)
- `options` (CacheOptions): Configuration object containing the TTL in milliseconds

**Returns:** void

**Behavior:**
- Stores the value in an internal cache store
- Calculates expiration time as: `current time + ttl`
- If a key already exists, it will be overwritten with the new value and TTL

**Example:**
```typescript
import { setCache } from 'utility-lib';

// Cache a user object for 30 seconds
setCache('user:123', { id: 123, name: 'John Doe' }, { ttl: 30000 });

// Cache a string for 5 minutes
setCache('session:abc', 'token-xyz', { ttl: 300000 });

// Cache any type of data
setCache('config', { apiUrl: 'https://api.example.com', timeout: 5000 }, { ttl: 60000 });
```

---

### `getCache<T>(key: string): T | null`

Retrieves a value from the cache if it exists and has not expired.

**Parameters:**
- `key` (string): Unique identifier of the cached value to retrieve

**Returns:** 
- The cached value of type `T` if found and valid
- `null` if the key doesn't exist or the entry has expired

**Behavior:**
- Checks if the key exists in the cache
- If not found, returns `null` immediately
- If found, compares current time against the expiration time
- If expired, automatically deletes the entry and returns `null`
- If valid, returns the cached value as-is with its original type

**Example:**
```typescript
import { getCache } from 'utility-lib';

// Retrieve a cached user object
const user = getCache<{ id: number; name: string }>('user:123');
if (user) {
  console.log(`User: ${user.name}`);
} else {
  console.log('User not found in cache or expired');
}

// Retrieve a string value
const sessionToken = getCache<string>('session:abc');

// Safe retrieval with type safety
const config = getCache<Record<string, unknown>>('config');
if (config) {
  // Use the config...
}
```

---

### `clearCache(): void`

Removes all entries from the cache.

**Parameters:** None

**Returns:** void

**Behavior:**
- Immediately clears the entire in-memory cache store
- Removes all cached entries regardless of their expiration status
- Useful for resetting the cache state during testing or when clearing application state

**Example:**
```typescript
import { clearCache } from 'utility-lib';

// Clear all cached data
clearCache();

// After this call, all previously cached values will return null from getCache()
const result = getCache('user:123'); // returns null
```

---

## Usage Examples

### Basic Caching Workflow

```typescript
import { setCache, getCache, clearCache } from 'utility-lib';

// 1. Store some data in cache with 1 minute TTL
setCache('user:profile', { name: 'Alice', age: 30 }, { ttl: 60000 });

// 2. Retrieve the data immediately
const userProfile = getCache('user:profile');
console.log(userProfile); // { name: 'Alice', age: 30 }

// 3. Wait longer than 1 minute and try to retrieve
setTimeout(() => {
  const expiredProfile = getCache('user:profile');
  console.log(expiredProfile); // null (expired and auto-deleted)
}, 65000);

// 4. Clear all cache
clearCache();
```

### Caching with Different TTLs

```typescript
import { setCache, getCache } from 'utility-lib';

// Short-lived cache (temporary data)
setCache('request:temp', { data: 'temporary' }, { ttl: 5000 }); // 5 seconds

// Medium-lived cache (session data)
setCache('session:user', { userId: 123, token: 'abc' }, { ttl: 1800000 }); // 30 minutes

// Long-lived cache (configuration)
setCache('app:config', { apiUrl: 'https://api.example.com' }, { ttl: 3600000 }); // 1 hour
```

### Type-Safe Caching

```typescript
import { setCache, getCache } from 'utility-lib';

interface UserData {
  id: number;
  email: string;
  preferences: {
    theme: 'light' | 'dark';
    notifications: boolean;
  };
}

// Store typed data
setCache('user:data', {
  id: 1,
  email: 'user@example.com',
  preferences: { theme: 'dark', notifications: true }
} as UserData, { ttl: 900000 }); // 15 minutes

// Retrieve with type safety
const userData = getCache<UserData>('user:data');
if (userData) {
  console.log(userData.preferences.theme); // TypeScript knows 'preferences' exists
}
```

## Important Notes

- **Memory-Based**: This cache stores data in application memory. It is not persistent and will be cleared when the application restarts.
- **Automatic Expiration**: Entries are automatically deleted when accessed after their TTL has expired.
- **Type Safety**: Generic type parameters (`<T>`) ensure type-safe caching and retrieval.
- **Thread-Safe Considerations**: This implementation uses a Map and is designed for single-threaded JavaScript environments. For multi-threaded scenarios, additional synchronization may be needed.
- **Memory Management**: Be mindful of cache size when storing large objects or caching for long periods, as expired entries are only deleted on access attempts.

## Best Practices

1. **Choose Appropriate TTLs**: Set TTL values based on how frequently data changes. Short-lived for frequently-updated data, longer for stable configuration.
2. **Always Handle Null**: Always check for `null` returns from `getCache()` as the value may have expired.
3. **Type Your Cache**: Use generic type parameters for better IDE support and type safety.
4. **Avoid Storing Sensitive Data**: This is an in-memory cache; do not store passwords, API keys, or other sensitive information without considering security implications.
5. **Monitor Cache Size**: Keep track of what you're caching to avoid memory growth issues in long-running applications.
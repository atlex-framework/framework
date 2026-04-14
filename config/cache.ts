export interface CacheStoreConfig {
  driver: 'memory' | 'redis' | 'file' | 'null'
  prefix?: string
  ttl?: number
  host?: string
  port?: number
  password?: string
  path?: string
}

export interface CacheConfig {
  default: string
  stores: Record<string, CacheStoreConfig>
}

export const cacheConfig: CacheConfig = {
  default: process.env['CACHE_DRIVER'] ?? 'memory',
  stores: {
    memory: {
      driver: 'memory',
      prefix: 'atlex_',
      ttl: 3600,
    },
    file: {
      driver: 'file',
      prefix: 'atlex_',
      path: './storage/framework/cache',
      ttl: 3600,
    },
    redis: {
      driver: 'redis',
      host: process.env['REDIS_HOST'] ?? '127.0.0.1',
      port: Number(process.env['REDIS_PORT'] ?? 6379),
      password: process.env['REDIS_PASSWORD'],
      prefix: 'atlex_',
      ttl: 3600,
    },
  },
}

export interface SyncConnectionConfig {
  driver: 'sync'
}

export interface DatabaseConnectionConfig {
  driver: 'database'
  table: string
  retry_after: number
  after_commit: boolean
}

export interface BullMQConnectionConfig {
  driver: 'bullmq'
  host: string
  port: number
  password?: string
}

export type QueueConnectionConfig =
  | SyncConnectionConfig
  | DatabaseConnectionConfig
  | BullMQConnectionConfig

export interface QueueConfig {
  default: string
  connections: Record<string, QueueConnectionConfig>
  failed: {
    driver: 'database'
    table: string
  }
}

export const queueConfig: QueueConfig = {
  default: process.env['QUEUE_CONNECTION'] ?? 'sync',
  connections: {
    sync: {
      driver: 'sync',
    },
    database: {
      driver: 'database',
      table: 'jobs',
      retry_after: 90,
      after_commit: false,
    },
    bullmq: {
      driver: 'bullmq',
      host: process.env['REDIS_HOST'] ?? '127.0.0.1',
      port: Number(process.env['REDIS_PORT'] ?? 6379),
      password: process.env['REDIS_PASSWORD'],
    },
  },
  failed: {
    driver: 'database',
    table: 'failed_jobs',
  },
}

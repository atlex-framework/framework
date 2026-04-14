export interface DatabaseConnectionConfig {
  driver: 'sqlite' | 'mysql' | 'pg'
  host?: string
  port?: number
  database: string
  username?: string
  password?: string
}

export interface DatabaseConfig {
  default: string
  connections: Record<string, DatabaseConnectionConfig>
}

export const databaseConfig: DatabaseConfig = {
  default: process.env['DB_CONNECTION'] ?? 'sqlite',
  connections: {
    sqlite: {
      driver: 'sqlite',
      database: process.env['DB_DATABASE'] ?? './database.sqlite',
    },
    mysql: {
      driver: 'mysql',
      host: process.env['DB_HOST'] ?? '127.0.0.1',
      port: Number(process.env['DB_PORT'] ?? 3306),
      database: process.env['DB_DATABASE'] ?? 'atlex',
      username: process.env['DB_USERNAME'] ?? 'root',
      password: process.env['DB_PASSWORD'] ?? '',
    },
    pg: {
      driver: 'pg',
      host: process.env['DB_HOST'] ?? '127.0.0.1',
      port: Number(process.env['DB_PORT'] ?? 5432),
      database: process.env['DB_DATABASE'] ?? 'atlex',
      username: process.env['DB_USERNAME'] ?? 'postgres',
      password: process.env['DB_PASSWORD'] ?? '',
    },
  },
}

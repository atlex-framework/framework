export interface AppConfig {
  name: string
  env: string
  port: number
  key: string
  debug: boolean
}

export const appConfig: AppConfig = {
  name: process.env['APP_NAME'] ?? 'AtelxApp',
  env: process.env['APP_ENV'] ?? 'production',
  port: Number(process.env['APP_PORT'] ?? 3000),
  key: process.env['APP_KEY'] ?? '',
  debug: process.env['APP_ENV'] === 'local',
}

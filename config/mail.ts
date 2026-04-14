export interface SmtpMailerConfig {
  transport: 'smtp'
  host: string
  port: number
  username: string
  password: string
  encryption: 'tls' | 'ssl' | null
}

export interface LogMailerConfig {
  transport: 'log'
}

export interface SesMailerConfig {
  transport: 'ses'
  key: string
  secret: string
  region: string
}

export type MailerConfig = SmtpMailerConfig | LogMailerConfig | SesMailerConfig

export interface MailFromConfig {
  address: string
  name: string
}

export interface MailConfig {
  default: string
  mailers: Record<string, MailerConfig>
  from: MailFromConfig
}

export const mailConfig: MailConfig = {
  default: process.env['MAIL_MAILER'] ?? 'log',
  mailers: {
    log: {
      transport: 'log',
    },
    smtp: {
      transport: 'smtp',
      host: process.env['MAIL_HOST'] ?? 'smtp.mailpit.local',
      port: Number(process.env['MAIL_PORT'] ?? 1025),
      username: process.env['MAIL_USERNAME'] ?? '',
      password: process.env['MAIL_PASSWORD'] ?? '',
      encryption: null,
    },
    ses: {
      transport: 'ses',
      key: process.env['AWS_ACCESS_KEY_ID'] ?? '',
      secret: process.env['AWS_SECRET_ACCESS_KEY'] ?? '',
      region: process.env['AWS_DEFAULT_REGION'] ?? 'us-east-1',
    },
  },
  from: {
    address: process.env['MAIL_FROM_ADDRESS'] ?? 'hello@example.com',
    name: process.env['MAIL_FROM_NAME'] ?? process.env['APP_NAME'] ?? 'AtelxApp',
  },
}

import type { AuthConfig } from '@atlex/auth'

export const authConfig: AuthConfig = {
  defaults: {
    guard: 'jwt',
    passwords: 'users',
  },
  guards: {
    jwt: {
      driver: 'jwt',
      provider: 'users',
    },
  },
  providers: {
    users: {
      driver: 'orm',
      model: 'User',
    },
  },
  passwords: {
    users: {
      provider: 'users',
      expire: 60,
      throttle: 60,
    },
  },
  jwt: {
    secret: process.env['JWT_SECRET'] ?? 'change-me-in-production',
    ttl: 3600,
    algorithm: 'HS256',
  },
}

import 'reflect-metadata'

import { AuthServiceProvider } from '@atlex/auth'
import { CacheServiceProvider } from '@atlex/cache'
import { Application } from '@atlex/core'
import { MailServiceProvider } from '@atlex/mail'

import { authConfig } from '../config/auth.js'
import { cacheConfig } from '../config/cache.js'
import { mailConfig } from '../config/mail.js'

/**
 * Create and configure the Atlex application instance.
 *
 * Service providers are registered in dependency order:
 *   core (implicit) → auth → cache → mail → queue
 */
export function createApplication(): Application {
  const application = new Application()

  application
    .register(new AuthServiceProvider(authConfig))
    .register(new CacheServiceProvider(cacheConfig))
    .register(new MailServiceProvider(mailConfig))

  return application
}

/**
 * Singleton application instance used across routes and tests.
 */
export const app = createApplication()

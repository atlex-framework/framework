import { Route } from '@atlex/core'
import type { Request, Response } from '@atlex/core'

import { HomeController } from '../app/Http/Controllers/HomeController.js'

/**
 * Web routes — HTML responses, session-based auth.
 */

Route.get('/', [HomeController, 'index'])

Route.get('/health', (_req: Request, res: Response): void => {
  res.json({ status: 'ok', timestamp: new Date() })
})

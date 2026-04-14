import { Route } from '@atlex/core'
import type { Request, Response } from '@atlex/core'

import { AuthMiddleware } from '../app/Http/Middleware/AuthMiddleware.js'

/**
 * API routes — stateless, JSON responses.
 */

Route.group({ middleware: [AuthMiddleware.name] }, () => {
  Route.get('/api/user', (req: Request, res: Response): void => {
    res.json({ user: req.user })
  })
})

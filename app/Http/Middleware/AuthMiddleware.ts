import { AuthManager } from '@atlex/auth'
import type { NextFunction, Request, Response } from '@atlex/core'

/**
 * Verifies that the incoming request carries a valid JWT bearer token.
 * Attaches the resolved user to `req.user` on success.
 * Responds with 401 Unauthorized when the token is missing or invalid.
 */
export class AuthMiddleware {
  public constructor(private readonly auth: AuthManager) {}

  public async handle(req: Request, res: Response, next: NextFunction): Promise<void> {
    const header = req.headers['authorization']

    if (!header || !header.startsWith('Bearer ')) {
      res.status(401).json({ message: 'Unauthenticated.' })
      return
    }

    const token = header.slice(7)

    try {
      const guard = this.auth.guard('jwt')
      const user = await guard.authenticateByToken(token)

      if (!user) {
        res.status(401).json({ message: 'Unauthenticated.' })
        return
      }

      // Attach the authenticated user to the request for downstream handlers
      ;(req as Request & { user: typeof user }).user = user
      next()
    } catch {
      res.status(401).json({ message: 'Unauthenticated.' })
    }
  }
}

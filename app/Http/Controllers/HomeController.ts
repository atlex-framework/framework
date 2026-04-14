import type { Request, Response } from '@atlex/core'

/**
 * Handles incoming requests to the application home route.
 */
export class HomeController {
  /**
   * Display the application welcome page.
   */
  public index(_req: Request, res: Response): void {
    res.json({
      message: 'Welcome to Atlex',
      version: '1.0.0',
      docs: 'https://atlex.dev/docs',
      timestamp: new Date().toISOString(),
    })
  }
}

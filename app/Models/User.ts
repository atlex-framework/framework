import type { Authenticatable } from '@atlex/auth'
import { Model } from '@atlex/orm'

/**
 * The User model representing a registered application user.
 *
 * @example
 * const user = await User.findOrFail(1)
 * const user = await User.where('email', '=', 'jane@example.com').first()
 */
export class User extends Model implements Authenticatable {
  /** Database table backing this model. */
  public static override table = 'users'

  /** Attributes that may be mass-assigned. */
  public static override fillable = ['name', 'email', 'password']

  /** Attributes excluded from JSON serialization. */
  public static override hidden = ['password']

  // ── Attribute declarations ──────────────────────────────────────────────

  declare public id: number
  declare public name: string
  declare public email: string
  declare public password: string
  declare public emailVerifiedAt: Date | null
  declare public rememberToken: string | null
  declare public createdAt: Date
  declare public updatedAt: Date

  // ── Authenticatable contract ────────────────────────────────────────────

  public getAuthIdentifier(): number {
    return this.id
  }

  public getAuthIdentifierName(): string {
    return 'id'
  }

  public getAuthPassword(): string {
    return this.password
  }

  public getRememberToken(): string | null {
    return this.rememberToken
  }

  public setRememberToken(token: string): void {
    this.rememberToken = token
  }

  public getRememberTokenName(): string {
    return 'remember_token'
  }
}

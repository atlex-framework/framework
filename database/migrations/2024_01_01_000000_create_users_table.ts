/* eslint-disable unicorn/filename-case */
import type { QueryBuilder } from '@atlex/orm'

/**
 * Creates the `users` table.
 *
 * Run:   atlex migrate
 * Roll back: atlex migrate:rollback
 */

export async function up(db: QueryBuilder): Promise<void> {
  await db.schema().createTable('users', (table) => {
    table.increments('id').primary()
    table.string('name').notNullable()
    table.string('email').notNullable().unique()
    table.string('password').notNullable()
    table.timestamp('email_verified_at').nullable()
    table.string('remember_token', 100).nullable()
    table.timestamps(true, true) // created_at, updated_at
  })
}

export async function down(db: QueryBuilder): Promise<void> {
  await db.schema().dropTableIfExists('users')
}

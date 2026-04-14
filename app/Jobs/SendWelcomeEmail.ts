import { MailManager, Mailable, Envelope, Content, MailAddress } from '@atlex/mail'
import { Job } from '@atlex/queue'

import type { User } from '../Models/User.js'

/**
 * Welcome email mailable sent to newly registered users.
 */
class WelcomeMail extends Mailable {
  public constructor(private readonly user: User) {
    super()
  }

  public override envelope(): Envelope {
    return new Envelope({
      to: [new MailAddress(this.user.email, this.user.name)],
      subject: `Welcome to Atlex, ${this.user.name}!`,
    })
  }

  public override content(): Content {
    return new Content({
      text: [
        `Hi ${this.user.name},`,
        '',
        'Welcome to Atlex! Your account has been created successfully.',
        '',
        'Get started by visiting https://atlex.dev/docs',
        '',
        'Best,',
        'The Atlex Team',
      ].join('\n'),
    })
  }
}

/**
 * Dispatched when a new user registers.
 * Sends a welcome email via the configured mail driver.
 *
 * @example
 * await dispatch(new SendWelcomeEmail(user))
 */
export class SendWelcomeEmail extends Job {
  public constructor(
    private readonly user: User,
    private readonly mail: MailManager,
  ) {
    super()
  }

  public async handle(): Promise<void> {
    await this.mail.send(new WelcomeMail(this.user))
  }
}

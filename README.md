# ![Atlex](public/logo.svg)

**A full-stack TypeScript framework for Node.js**

Build elegant, full-stack applications with the developer experience you love.

[npm version](https://www.npmjs.com/package/@atlex/core)
[CI](https://github.com/atlex-framework/atlex/actions)
[codecov](https://codecov.io/gh/atlex-framework/atlex)
[TypeScript](https://www.typescriptlang.org/)
[License: MIT](LICENSE)
[Node.js](https://nodejs.org)

[Documentation](https://atlex.dev) · [Getting Started](#-quick-start) · [Packages](#-packages) · [Contributing](CONTRIBUTING.md)

---

## ✨ Why Atlex?

Atlex is built for the **TypeScript ecosystem** with a focus on developer experience: expressive routing, a powerful ORM, built-in auth, queues, mail, and more.

| Feature                     | Description                                                      |
| --------------------------- | ---------------------------------------------------------------- |
| 🎯 **Expressive Routing**   | Define routes with decorators or a fluent API                    |
| 🏗️ **Dependency Injection** | Built-in IoC container with decorator-based DI                   |
| 🗃️ **Powerful ORM**         | ActiveRecord models, migrations, seeders, and factories          |
| 🔐 **Authentication**       | JWT + session auth with guards, middleware, and password hashing |
| 📬 **Mail**                 | Fluent mail builder with SMTP, SES, Mailgun drivers              |
| 📦 **Queue**                | Background jobs with Redis, SQS, database drivers                |
| 🔔 **Notifications**        | Multi-channel notifications: mail, Slack, database               |
| 💾 **Cache**                | Redis, file, in-memory cache drivers with tags and locks         |
| 📁 **Storage**              | Local, S3, GCS filesystem abstraction                            |
| ⚙️ **Config**               | Centralized config with `.env` support and type-safe access      |
| 📝 **Logging**              | Multi-channel logging: console, file, daily rotation             |
| 🔒 **Encryption**           | AES-256-GCM encryption with key rotation                         |
| 🧪 **Testing**              | First-class testing toolkit: HTTP client, fakes, assertions      |

## 🚀 Quick Start

```bash
# Create a new project (npm / pnpm / yarn)
pnpm create @atlex/atlex-app my-app

# Navigate and install
cd my-app
pnpm install

# Start development server
pnpm dev
```

Your app is running at `http://localhost:3000` 🎉

## 📦 Packages

Atlex is a modular monorepo — use what you need:

| Package                                          | Description                                           | Version                                                   |
| ------------------------------------------------ | ----------------------------------------------------- | --------------------------------------------------------- |
| `[@atlex/core](packages/core)`                   | IoC container, routing, middleware, service providers | [npm](https://www.npmjs.com/package/@atlex/core)          |
| `[@atlex/orm](packages/orm)`                     | ActiveRecord ORM, migrations, seeders, factories      | [npm](https://www.npmjs.com/package/@atlex/orm)           |
| `[@atlex/auth](packages/auth)`                   | JWT + session authentication, guards, hashing         | [npm](https://www.npmjs.com/package/@atlex/auth)          |
| `[@atlex/queue](packages/queue)`                 | Background job processing (Redis, SQS, database)      | [npm](https://www.npmjs.com/package/@atlex/queue)         |
| `[@atlex/mail](packages/mail)`                   | Email sending (SMTP, SES, Mailgun)                    | [npm](https://www.npmjs.com/package/@atlex/mail)          |
| `[@atlex/cache](packages/cache)`                 | Caching (Redis, file, memory) with tags and locks     | [npm](https://www.npmjs.com/package/@atlex/cache)         |
| `[@atlex/config](packages/config)`               | Configuration management with `.env` support          | [npm](https://www.npmjs.com/package/@atlex/config)        |
| `[@atlex/log](packages/log)`                     | Structured logging (console, file, daily)             | [npm](https://www.npmjs.com/package/@atlex/log)           |
| `[@atlex/storage](packages/storage)`             | Filesystem abstraction (local, S3, GCS)               | [npm](https://www.npmjs.com/package/@atlex/storage)       |
| `[@atlex/encryption](packages/encryption)`       | AES-256-GCM encryption with key rotation              | [npm](https://www.npmjs.com/package/@atlex/encryption)    |
| `[@atlex/notifications](packages/notifications)` | Multi-channel notifications                           | [npm](https://www.npmjs.com/package/@atlex/notifications) |
| `[@atlex/testing](packages/testing)`             | Testing toolkit: HTTP client, fakes, assertions       | [npm](https://www.npmjs.com/package/@atlex/testing)       |
| `[@atlex/cli](cli)`                              | CLI binary: dev server, generators, migrations        | [npm](https://www.npmjs.com/package/@atlex/cli)           |

## 💡 Code Examples

### Define a Route with a Controller

```typescript
import { Controller, Get, Post, Middleware } from '@atlex/core'
import { auth } from '@atlex/auth'

@Controller('/users')
@Middleware(auth())
export class UserController {
  @Get('/')
  async index() {
    return User.query().paginate(15)
  }

  @Post('/')
  async store(@Body() data: CreateUserDto) {
    return User.create(data)
  }
}
```

### Work with Models (ActiveRecord)

```typescript
import { Model, Column, HasMany, BeforeCreate } from '@atlex/orm'
import { hash } from '@atlex/auth'

export class User extends Model {
  static table = 'users'

  @Column()
  declare name: string

  @Column()
  declare email: string

  @HasMany(() => Post)
  declare posts: Post[]

  @BeforeCreate()
  async hashPassword() {
    this.password = await hash(this.password)
  }
}

// Querying — fluent, chainable, type-safe
const users = await User.query()
  .where('active', true)
  .with('posts')
  .orderBy('created_at', 'desc')
  .paginate(15)
```

### Fluent Routing API

```typescript
import { Route } from '@atlex/core'

Route.get('/', (_req, res) => {
  res.json({ message: 'Welcome to Atlex' })
})

Route.group('/api', () => {
  Route.middleware(['auth']).group(() => {
    Route.get('/users', [UserController, 'index'])
    Route.post('/users', [UserController, 'store'])
  })
})
```

### Send Notifications

```typescript
import { Notification, MailMessage, SlackMessage } from '@atlex/notifications'

export class OrderShipped extends Notification {
  via() {
    return ['mail', 'slack', 'database']
  }

  toMail(notifiable: User): MailMessage {
    return new MailMessage()
      .subject('Your order has shipped!')
      .greeting(`Hello ${notifiable.name}`)
      .line(`Your order #${this.order.id} is on its way.`)
      .action('Track Order', this.order.trackingUrl)
  }

  toSlack(): SlackMessage {
    return new SlackMessage()
      .to('#orders')
      .content(`Order #${this.order.id} shipped to ${this.order.address}`)
  }
}

// Send it
await user.notify(new OrderShipped(order))
```

### Background Jobs

```typescript
import { Job } from '@atlex/queue'

export class ProcessPodcast extends Job {
  static queue = 'podcasts'
  static maxTries = 3

  async handle() {
    const podcast = this.data.podcast
    // Process the podcast audio...
  }
}

// Dispatch
await new ProcessPodcast({ podcast }).dispatch()

// Dispatch with delay
await new ProcessPodcast({ podcast }).delay(60).dispatch()
```

### Testing with Fakes

```typescript
import { test, expect } from 'vitest'
import { TestClient, MailFake, QueueFake } from '@atlex/testing'

test('user registration sends welcome email', async () => {
  const mail = MailFake.install()
  const queue = QueueFake.install()

  const response = await TestClient.post('/register', {
    name: 'Karen',
    email: 'karen@example.com',
    password: 'secret123',
  })

  response.assertCreated()
  mail.assertSent(WelcomeMail, (m) => m.to === 'karen@example.com')
  queue.assertPushed(ProcessNewUser)
})
```

## 🏗️ Architecture

```
atlex/
├── packages/
│   ├── core/           — IoC, routing, middleware, providers
│   ├── orm/            — Models, migrations, query builder
│   ├── auth/           — Authentication, guards, hashing
│   ├── queue/          — Job dispatching + workers
│   ├── mail/           — Email sending
│   ├── cache/          — Cache drivers
│   ├── config/         — Configuration management
│   ├── log/            — Structured logging
│   ├── storage/        — Filesystem abstraction
│   ├── encryption/     — AES encryption
│   ├── notifications/  — Multi-channel notifications
│   └── testing/        — Test utilities
├── cli/                — atlex binary + generators
├── create-atlex-app/   — CLI scaffolding tool
└── docs/               — VitePress documentation
```

## 🤝 Contributing

We love contributions! See our [Contributing Guide](CONTRIBUTING.md) for details.

```bash
# Clone the repo
git clone https://github.com/atlex-framework/atlex.git
cd atlex

# Install dependencies
corepack enable && corepack prepare pnpm@10.14.0 --activate
pnpm install

# Run tests
pnpm test

# Run the full quality pipeline
pnpm quality
```

## 📄 License

MIT © [Karen Hamazaspyan](https://github.com/khamazaspyan)

---

Built with 💜 by Karen Hamazaspyan

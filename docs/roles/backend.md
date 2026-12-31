# Backend Implementation Guide

This guide documents the public API architecture and the conventions for contributing to `backend/`. Local coding-agent instructions are stored in ignored `AGENTS.md` files and are not required to use this guide.

## Application layout

| Location | Responsibility |
| --- | --- |
| `src/main.ts` | Nest bootstrap, global prefix, CORS, validation, and exception filter |
| `src/app.module.ts` | Root module composition |
| `src/config/` | Validated application configuration |
| `src/database/` | PostgreSQL setup and versioned migrations |
| `src/modules/<feature>/` | Feature controllers, services, DTOs, entities, and modules |
| `src/modules/shared/` | Shared authentication, guards, decorators, and API error handling |

## API and domain flow

Controllers map HTTP requests to feature services. DTOs define and validate request contracts. Services own domain behavior and repository access. Entities describe PostgreSQL persistence. Register feature modules and repositories through Nest modules rather than reaching across unrelated features from controllers.

The API uses the `/api` prefix. PostgreSQL is configured through `DATABASE_URL`; migrations run at startup with TypeORM schema synchronization disabled. Authenticated routes use the shared access guard and role metadata. Product catalog reads are public; staff writes are role-protected. Customers can create and view their own orders, while staff can manage fulfillment. Customer product reviews require a delivered order containing that product.

## Security and persistence

Validate and transform untrusted input at the boundary. Never accept browser-submitted prices, stock values, roles, payment results, or order status as authoritative. Calculate order totals from database prices and reserve stock transactionally. Use database migrations for schema changes and design rollback steps. Keep multi-record business operations transactional and account for concurrency on stock and order workflows.

Use password hashes and signed sessions. Keep `JWT_SECRET`, administrator credentials, and database URLs in environment variables. `.env.example` may contain safe placeholders only. The shared exception filter returns client-safe errors in the shape `notification: { type, message }`; do not expose internals or sensitive customer data.

## Local commands

Run from the repository root after installing workspace dependencies:

```bash
npm run dev:backend
npm run build --workspace @gadget-galaxy/backend
```

The API normally serves at `http://localhost:3001/api`. Copy `backend/.env.example` to `backend/.env` and configure PostgreSQL, a 32-character `JWT_SECRET`, and admin setup values. Keep `.env` private.

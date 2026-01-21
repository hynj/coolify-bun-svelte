# CLAUDE.md

This file provides guidance to Claude Code when working with this repository.

## Project Overview

Minimal SvelteKit + Bun template with raw Bun SQL (SQLite). Designed for Coolify deployment.

## Commands

```bash
bun run dev      # Development server
bun run build    # Production build
bun run preview  # Preview production build
bun run check    # Type checking
```

## Architecture

- **Runtime**: Bun
- **Framework**: SvelteKit with Svelte 5
- **Database**: Bun's native SQL interface with SQLite
- **Styling**: Tailwind CSS v4
- **Adapter**: @sveltejs/adapter-node

### Database

Raw Bun SQL in `src/lib/server/db/index.ts`:

```ts
import { sql } from '$lib/server/db';

// Query (await returns array of objects)
const users = await sql`SELECT * FROM users` as User[];

// Insert/Update
await sql`INSERT INTO users (name) VALUES (${name})`;
```

No ORM - write raw SQL queries directly.

### Migrations

SQL migrations in `src/lib/server/db/migrations/`. Files are `.sql` named with numeric prefix (e.g., `001_create_users.sql`).

Run migrations:
```ts
import { migrate } from '$lib/server/db/migrate';
await migrate(); // Idempotent - safe to call on every request
```

Migrations are tracked in `_migrations` table.

### Remote Functions

Enabled in `svelte.config.js`. Create `*.remote.ts` files for server functions with full type inference.

### Key Config

- Vite excludes "bun" from bundling (required for Bun SQL)
- Production uses `bun --sql-preconnect` flag
- SQLite stored in `/usr/src/app/data` (Docker volume mount)

## Environment

- `DATABASE_PATH` - SQLite file path (default: `./data/app.sqlite`)

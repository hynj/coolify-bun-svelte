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
const users = sql`SELECT * FROM users`;
```

No ORM - write raw SQL queries directly.

### Remote Functions

Enabled in `svelte.config.js`. Create `*.remote.ts` files for server functions with full type inference.

### Key Config

- Vite excludes "bun" from bundling (required for Bun SQL)
- Production uses `bun --sql-preconnect` flag
- SQLite stored in `/usr/src/app/data` (Docker volume mount)

## Environment

- `DATABASE_PATH` - SQLite file path (default: `./data/app.sqlite`)

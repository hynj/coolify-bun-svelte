# bun-coolify-template

A minimal SvelteKit + Bun template with raw Bun SQL, optimized for deployment on Coolify.

## Features

- SvelteKit with Svelte 5
- Bun runtime with native SQL interface
- SQLite database (file-based)
- Tailwind CSS v4
- Remote functions enabled
- Docker-ready with persistent volume support

## Development

```bash
# Install dependencies
bun install

# Start development server
bun run dev

# Type check
bun run check

# Build for production
bun run build
```

## Database

This template uses Bun's native SQL interface with SQLite:

```ts
import { sql } from '$lib/server/db';

// Query example
const users = sql`SELECT * FROM users`;
```

Database file location is configured via `DATABASE_PATH` environment variable (defaults to `./data/app.sqlite`).

## Docker Deployment

The included Dockerfile creates a production image. For Coolify deployment:

1. Push to GitHub
2. Connect repo to Coolify
3. Configure volume mount for persistent data:
   - Container path: `/usr/src/app/data`
   - This preserves SQLite data across deployments

The app runs on port 3001 by default.

## Environment Variables

Copy `.env.example` to `.env`:

```bash
DATABASE_PATH=./data/app.sqlite
```

## Project Structure

```
src/
  lib/
    server/
      db/
        index.ts    # Bun SQL connection
    index.ts        # Shared lib exports
  routes/
    +layout.svelte  # Root layout
    +page.svelte    # Home page
    layout.css      # Tailwind imports
  app.html          # HTML template
  app.d.ts          # App types
static/             # Static assets
data/               # SQLite volume mount point
```

# NOVA — Coming Soon Landing Page

A polished “coming soon” landing page for **NOVA** — built for high-conversion waitlist capture with a premium, futuristic aesthetic.

## Tech Stack

- Vite + React + TypeScript
- Tailwind CSS (v4) + shadcn/ui-style components (Radix UI)
- Express (production static server + SPA fallback)
- pnpm

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- pnpm

### Install

```bash
pnpm install
```

### Run (Dev)

```bash
pnpm dev
```

Vite runs on `http://localhost:3000` by default.

## Scripts

```bash
pnpm dev       # Start Vite dev server
pnpm build     # Build the client and bundle the production server into dist/
pnpm start     # Run the production server (serves dist/public)
pnpm preview   # Preview the Vite build locally
pnpm check     # Type-check (tsc --noEmit)
pnpm format    # Prettier format
```

## Production Build

```bash
pnpm build
pnpm start
```

Notes:

- The client build outputs to `dist/public/`.
- The Express server is bundled into `dist/index.js` and serves the SPA with a catch-all route.
- `PORT` can be set to change the listening port (defaults to `3000`).

If you’re on Windows, `pnpm start` may require setting `NODE_ENV=production` differently (for example via `cross-env`) depending on your shell.

## Project Structure

```text
client/   # Vite + React app
server/   # Express server (static hosting + SPA fallback)
shared/   # Shared utilities/types (aliased as @shared)
dist/     # Production output (generated)
```

## Design Notes

See [ideas.md](./ideas.md) for the design philosophy and brand direction.

## License

MIT — see [LICENSE](./LICENSE).

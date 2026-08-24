# Portfolio

Personal portfolio site. Live at [dylanlatimer.ca](https://www.dylanlatimer.ca).

## Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **UI**: React 19, Tailwind 4, CSS Modules, CVA
- **i18n**: next-intl (English and French, French default)
- **Data fetching**: TanStack Query
- **Backend**: Supabase, Resend, Upstash Redis
- **Validation**: Zod 4
- **Testing**: Vitest

## Getting started

```bash
pnpm install
cp .env.example .env.local
# fill in .env.local
pnpm dev
```

## Environment variables

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase anon key |
| `RESEND_API_KEY` | Resend API key |
| `CONTACT_FROM_EMAIL` | Sender address for contact notifications |
| `CONTACT_TO_EMAIL` | Your address, where contact submissions land |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis URL |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis token |
| `NEXT_PUBLIC_APP_URL` | Site URL, used for metadata and sitemap generation |
| `NEXT_PUBLIC_EQUIVOX_LIVE_URL` | Live Equivox URL for case study links |
| `NEXT_PUBLIC_AKUBA_LIVE_URL` | Live Akuba URL for case study links |

The contact form (`POST /api/contact`) is the only API route. Submissions are saved to Supabase and trigger a Resend email notification. Rate limited to 5 per hour per IP via Upstash.

## Project structure

```
src/
  app/           # App Router pages and the /api/contact route
  features/      # Feature-scoped components, hooks, and API logic
  card-kit/      # Portable product mock UI (see card-kit/README.md)
  common/        # Shared primitives, icons, hooks, reveal animations
  lib/           # API client, error classes, Supabase clients, rate limiter
  i18n/          # next-intl routing config
  messages/      # Translation files (en.json, fr.json)
  styles/        # Tailwind theme tokens and global CSS
  types/         # Generated Supabase types
  utils/         # cn(), locale path helpers
  proxy.ts       # Middleware: i18n routing + Supabase session refresh
```

### card-kit

`src/card-kit/` is a self-contained set of interactive 3D and flat product mock UI cards used in the Equivox and Akuba case studies. ESLint rules ban it from importing anything from the host app so it stays portable. Details in `src/card-kit/README.md`.

## Auth

Supabase auth is wired up (clients, middleware session refresh, error classes) but there is no auth-gated UI. It is kept because this site will eventually run features that require it.

## docs/flow.md

A personal development standard carried across all my Next.js projects. Covers conventions for API routes, error handling, TanStack Query, and data flow. Not fully implemented here because this project does not need it yet, but it is the reference when adding features.

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Dev server with Turbopack |
| `pnpm build` | Production build |
| `pnpm test` | Vitest watch mode |
| `pnpm test:run` | Vitest single run (CI) |
| `pnpm gen_webapp` | Regenerate Supabase TypeScript types from the live schema |

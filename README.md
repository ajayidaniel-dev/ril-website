# RIL Website (Next.js App Router)

Production-oriented starter using the latest stable **Next.js** (App Router), **TypeScript** (strict), **Tailwind CSS v4**, **ESLint**, and **Prettier**.

## Requirements

- **Node.js** 20.9+ (recommended: current LTS such as 22.x)

## Setup

```bash
npm install
cp .env.example .env.local
```

Edit `.env.local` and set `NEXT_PUBLIC_SITE_URL` to your deployed origin in production (used for `metadataBase` and absolute URLs).

## Scripts

| Script                 | Description                      |
| ---------------------- | -------------------------------- |
| `npm run dev`          | Start the development server     |
| `npm run build`        | Production build                 |
| `npm run start`        | Run the production server        |
| `npm run lint`         | Run ESLint                       |
| `npm run lint:fix`     | Run ESLint with `--fix`          |
| `npm run format`       | Format the repo with Prettier    |
| `npm run format:check` | Check formatting without writing |

## Project layout

- `app/` — routes, layouts, and route-level `loading.tsx` / `error.tsx`
- `components/` — shared UI and layout
- `features/` — feature-oriented modules
- `lib/` — utilities and small server-side helpers
- `hooks/` — client hooks
- `types/` — shared TypeScript types
- `constants/` — app-wide constants

## Learn more

- [Next.js documentation](https://nextjs.org/docs)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
# ril-website-v2
# ril-website-v2
# ril-website

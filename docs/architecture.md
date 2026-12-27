# English Hujur Academy — Project Architecture

- `src/app/` — Next.js 14 App Router pages & REST API route handlers
- `src/components/` — Reusable UI components (`Navbar`, `Footer`)
- `src/lib/` — Prisma client, JWT auth helper, Signed PDF download token utility
- `src/styles/` — Global Tailwind CSS & Dark Premium Glossy UI classes
- `src/utils/` — Formatting helpers (`formatBDT`)
- `prisma/` — Prisma schema (`schema.prisma`) & seed script (`seed.js`)
- `database/` — Database setup reference docs
- `public/images/` — Hero, Coaching, PDF visuals + `logo.svg`
- `public/icons/` — `favicon.svg`
- `docs/preview-standalone.html` — Single-file browser preview (no server required)

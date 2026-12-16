# AGENTS.md

## Project snapshot
- Small Next.js App Router app (`next@16.5.2`, React 19) using TypeScript (`strict: true`) and Tailwind v4.
- Package manager: npm (`package-lock.json` present). No monorepo/workspaces.
- Not a git repo in this workspace.

## Commands (from `package.json`)
- `npm run dev` — start Next dev server (`next dev`).
- `npm run build` — production build (`next build`).
- `npm run start` — run production server (`next start`).
- `npm run lint` — runs `eslint` (script has no file args; pass paths explicitly when needed, e.g. `npx eslint app`).

No test script/framework is configured.

## Code layout / wiring
- `app/` — App Router root (`layout.tsx`, `page.tsx`, `globals.css`).
- `app/lib/auth.ts` — Better Auth server config (`betterAuth` + `mongodbAdapter`), currently hardcodes `mongodb://localhost:27017/database` and enables email/password auth.
- `app/api/auth/[...all]/route.ts` — intended Better Auth catch-all API route (currently empty).
- `app/api/auth/[...all]/auth-client.ts` — auth client location (currently empty). If wiring Better Auth, confirm the intended client/server split; the catch-all route must export the handler expected by `better-auth`/Next.
- `@/*` path alias maps to the repo root (`tsconfig.json`).

## Repo-specific notes
- `next.config.ts`: `cacheComponents: true`, `partialPrefetching: true`, and a Turbopack rule mapping `*.css` to `@tailwindcss/turbopack`.
- ESLint uses flat config (`eslint.config.mjs`) via `eslint-config-next` core-web-vitals + TypeScript presets; `.next/**`, `out/**`, `build/**`, `next-env.d.ts` are ignored.
- `.env` exists but is empty; `app/lib/auth.ts` does not read env vars yet. Do not assume secrets/config are loaded.
- On Windows PowerShell, bracketed route folders like `app/api/auth/[...all]/...` require `-LiteralPath` (or quoting/escaping) with cmdlets such as `Get-Content`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

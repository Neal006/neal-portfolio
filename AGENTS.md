# AGENTS.md: Project Memory
Last updated: 2026-12-17

## Identity
Neal Daftary's personal portfolio (neal-daftary.vercel.app, nealdaftary.live). Recruiters and engineers read it; content comes from the resume PDF plus the live GitHub profile (Neal006).

## Stack and Commands
Next.js 16 (App Router, Turbopack, React Compiler), React 19, TypeScript, Tailwind v4 (preflight only; styles are hand-written in globals.css), vitest. npm.
- install: `npm install` | dev: `npm run dev` | build: `npm run build` | start: `npx next start`
- test: `npm test` (src/lib/**/*.test.ts) | lint: `npx eslint src scripts` | types: `npx tsc --noEmit`
- refresh GitHub snapshot: `npm run sync:github` (GITHUB_TOKEN or `gh auth token`)

## Current State
Dec 2026: "VHS / CRT" makeover. The whole site is a dark CRT screen: scanlines, grain, rolling bar, rounded glass. Home (`/`) is a tape-deck carousel of the six featured projects. No AI assistant (chatbot and /api/chat were removed).

## Architecture
- `src/app/layout.tsx`: fonts (Inter Tight, JetBrains Mono, VT323), metadata, JSON-LD, global chrome (TvHeader, CRT overlays, glass, Loader). Pre-paint script restores the B&W switch (`data-bw` on html).
- `src/app/page.tsx` -> `components/tv/Deck.tsx` (client): CSS-3D tape carousel. Arrow keys, drag, wheel, tap. Enter or tap on the centre tape plays it (zoom, then router.push to `/work/[slug]`). Caption swaps per tape.
- `src/app/work/[slug]/page.tsx`: static project detail for `featuredProjects` (generateStaticParams, dynamicParams=false).
- `src/app/profile/page.tsx`: experience, open source (ossHighlights), recognition, toolkit, contact (`#open-source`, `#contact`). Static, no GitHub fetch.
- `src/app/blog/*`: three posts; layout only sets the reading column (global header provides nav).
- `components/tv`: Rv (line reveal), Loader (CSS-only 0 to 100 via @property --n), TvHeader (tape counter, nav), TvFooter (IST clock, B&W switch, Source, Email).
- Data: `src/data/profile.ts` (resume), `projects.ts` (OVERRIDES + FEATURED order over `projects.generated.ts`). `src/lib/github/*` + `scripts/sync-github.ts` kept for the snapshot, not rendered right now.

## Conventions
- No em dashes in copy, comments or prompts: use commas, colons, parentheses, ' | ' in titles, en dash only in date ranges.
- Original design: no copied assets, fonts, logos or text from any reference site.
- Colours only via CSS vars (--acc orange, --ink, --dim, --bg). Dark only.
- Performance: no backdrop-filter; animate transform/opacity only; overlays are fixed and pointer-events none.
- Home is `position: fixed` and non-scrolling (`html:has(.deck)`); inner pages scroll and the footer flows at the end of the page.
- Reveal timing uses `--base` (1.7s while the loader is up, 0 after `data-done`). New text uses `<Rv d={n}>`.
- Hooks: read browser state with useSyncExternalStore (no setState in effects; React Compiler lint).
- ACM chair role is PAST (Sep 2025 to Oct 2026): never phrase it as current.
- Never render private-repo PR titles; keep personal phone out of client data.

## QA
Headless Chromium at 320, 360, 390, 430, 667x375, 844x390, 768, 1024, 1280, 1440, 1920 on `/`, `/profile`, `/work/navkaar-ai`, `/blog`, a blog post: 0px horizontal overflow, no overlap between caption, header and footer, no console errors.

## Deploy
Production deploys from `main` via Vercel Git. GITHUB_TOKEN in Vercel is only needed for `sync:github` style live data.

## Changelog
2026-12-17 | VHS/CRT makeover, chatbot removed | layout, globals.css, components/tv, page, work, profile, blog layout | old sections, Navbar, Preloader, Lenis, chat API deleted

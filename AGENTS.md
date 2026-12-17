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
Dec 2026: "VHS / CRT" makeover. The whole site is a dark CRT screen: scanlines, grain, rolling bar, rounded glass, a short static burst on every page change. Each section is its own page with its own metaphor. No AI assistant (chatbot and /api/chat were removed).

## Architecture
- `src/app/layout.tsx`: fonts (Inter Tight, JetBrains Mono, VT323), metadata, JSON-LD, global chrome (TvHeader, CRT overlays, glass, Loader). `template.tsx` adds the channel-change static (`.zap`).
- `/` tape deck: `components/tv/Deck.tsx`, CSS-3D carousel of `featuredProjects` (arrows, drag, wheel, tap, Enter).
- `/work/[slug]`: static project detail.
- `/profile` teletext: `Teletext.tsx` (channels 100 About, 101 School, 102 Awards, 103 Paper, 104 Toolkit; fastext keys, arrows, 1 to 5), content server-rendered from `tt.tsx`. Publication has its own channel and is filtered out of Awards. Portrait `public/images/neal-teletext.png`.
- `/experience` VCR playback: `Vcr.tsx`, one role at a time, oldest to newest along the tape, rewind/forward buttons, segments, arrows, swipe. `revalidate = 86400`. (A TV "programme guide" timeline was tried and rejected by the owner: do not bring it back.)
- One-screen pages (`main.fit`): profile and experience never scroll. `components/tv/useFit.ts` picks the largest font size at which the screen's content fits; size their content in em/ch.
- `/open-source` tuner: `Tuner.tsx`, `ossHighlights` as radio stations; drag, tap, arrows or chips; static between stations. Merged PR and org counts come from `getGithubData()` (ISR 6h).
- `/contact` TV remote: `Remote.tsx` (1 to 4 pick, Enter opens, C copies the email).
- Mascot "mini Neal": `components/tv/Mascot.tsx` in the root layout (persists across pages). Pixel art in `lib/mascot/sprite.json` + `frames.ts` (tested). Walks the strip right of the footer links: toward the mouse or tap, with scroll, and on `nd:progress` events (`lib/mascot/progress.ts`, fired by Deck, Teletext, Vcr, Tuner). Waves and shows a one-line hint per page (hidden on any click, key or scroll). `pointer-events: none`, so it never takes a click. Height is `--mh`; layouts reserve that room.
- `/blog/*`: three posts; layout only sets the reading column.
- `components/tv`: Rv (line reveal), Loader (CSS-only count), TvHeader (counter, four-section nav), TvFooter (IST clock, B&W, Source when the page has one, Email).
- Data: `src/data/profile.ts` (resume), `projects.ts` (OVERRIDES + FEATURED over `projects.generated.ts`), `src/lib/github/*` + `scripts/sync-github.ts`.

## Conventions
- Profile and experience must not scroll at any size (owner requirement). New content must still fit at 320x568 and 667x375.
- No em dashes in copy, comments or prompts: use commas, colons, parentheses, ' | ' in titles, en dash only in date ranges.
- Original design: no copied assets, fonts, logos or text from any reference site.
- Colours only via CSS vars (--acc orange, --ink, --dim, --bg). Dark only.
- Performance: no backdrop-filter; animate transform/opacity only; overlays are fixed and pointer-events none.
- Home is `position: fixed` and non-scrolling (`html:has(.deck)`); inner pages scroll and the footer flows at the end of the page.
- Reveal timing uses `--base` (1.7s while the loader is up, 0 after `data-done`). New text uses `<Rv d={n}>`.
- Hooks: read browser state with useSyncExternalStore (no setState in effects; React Compiler lint).
- Every PR listed in `ossHighlights` must be a MERGED pull request (not an issue number); check before adding.
- Do not write claims on the owner's behalf (availability, response time).
- ACM chair role is PAST (Sep 2025 to Oct 2026): never phrase it as current.
- Never render private-repo PR titles; keep personal phone out of client data.

## QA
Headless Chromium at 320, 360, 390, 430, 667x375, 844x390, 768, 1024, 1280, 1440, 1920 on `/`, the four section pages, a work page and `/blog`: 0px horizontal overflow, no overlap between caption, header and footer, no console errors.

## Gotchas
- `next build` sometimes fails with "next/font/google queries have exactly one entry": transient Google Fonts fetch, rerun.

## Deploy
Production deploys from `main` via Vercel Git. GITHUB_TOKEN in Vercel is only needed for `sync:github` style live data.

## Changelog
2026-12-17 | Pixel mascot that follows the visitor | Mascot, lib/mascot, layout, globals.css (footer is now a left-grouped flex row) | 0 covered content at 12 sizes
2026-12-17 | Review round: teletext fits one screen, Paper channel split from Awards, programme guide replaced by VCR | Teletext, Vcr, useFit, globals.css | fit check: 0 scroll at 11 sizes, smallest text about 12px
2026-12-17 | Section pages: teletext, programme guide, tuner, remote | app/{profile,experience,open-source,contact}, components/tv, lib/timeline | fixed #47710 listed as a PR (it is an issue) and wrong OG domain
2026-12-17 | VHS/CRT makeover, chatbot removed | layout, globals.css, components/tv, page, work, profile, blog layout | old sections, Navbar, Preloader, Lenis, chat API deleted

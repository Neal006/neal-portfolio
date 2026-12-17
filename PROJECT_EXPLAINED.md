# Neal Daftary Portfolio, Explained

## 1. Simple version
Imagine an old TV with a shelf of VHS tapes in front of it. Each tape is one of my projects. You slide along the shelf with the arrow keys, a swipe or the mouse wheel, and the label on the front tells you what is on it. Press Enter on the tape in the middle and it "plays": you land on a page with the full story of that project. The screen has scanlines, film grain and a rolling bar like a real tube TV, and a switch turns the picture black and white.

## 2. Technical version
- Framework: Next.js 16 App Router. Pages are static (SSG). Only the tape deck, header counter, clock and B&W switch are client components.
- Home `/`: `Deck.tsx` keeps one `active` index. Every tape is a button placed with CSS variables `--o` (signed offset from the centre, wrapped around the ring) and `--a` (its absolute value); a single `transform` with `translate3d` and `rotateY` plus `perspective` on the stage makes the cover-flow look. No WebGL, no animation library: the cost is a handful of transforms.
- Input: keydown (arrows, Enter), pointer drag (70 px per step), wheel (50 px threshold, 400 ms cooldown), tap. Enter always plays the centre tape. Reduced motion skips the zoom.
- Look: fixed overlays (`.crt` scanlines, grain, rolling bar, `.glass` with an outer box-shadow that rounds the corners) all `pointer-events: none`. B&W is `filter: grayscale(1)` on `html`, remembered in localStorage and restored by an inline pre-paint script to avoid a flash.
- Loader: a CSS `@property --n` integer animates 0 to 100; `counter()` prints it and it drives the tick bar. After it lifts, `data-done` lets later page reveals skip the intro delay.
- Content: `profile.ts` (resume) and `projects.ts` (six featured projects) feed `/profile` and `/work/[slug]`. Blog posts are unchanged.
- Responsive: tape size is a root token (`--tw`); phones anchor the caption under the tape, short landscape screens keep only the title. Verified with headless Chromium from 320 to 1920 px.
- Removed: the AI chat assistant (UI, `/api/chat`, prompt), Lenis smooth scroll and the old editorial sections.

### Stack choices
- CSS 3D over three.js/OGL: much smaller bundle and no GPU risk on phones; the trade-off is less realistic lighting.
- CSS-only loader over a JS counter: works before hydration and cannot desync.
- useSyncExternalStore for clock, counter and B&W: no setState in effects, SSR-safe snapshots.

### Run and test
`npm install`, `npm run dev`; `npm test`, `npx eslint src scripts`, `npx tsc --noEmit`, `npm run build`.

## 3. Likely developer questions
- Why a TV? It makes the project list the hero and keeps the page to one screen with a clear interaction. The rest (profile, details) is conventional scrolling pages.
- Is it accessible? Tapes are real buttons with labels, the carousel has a live region and instructions, reduced motion disables the loader, flicker and zoom, and focus rings stay visible.
- Why no WebGL? See stack choices; cost and robustness.
- Where does the data come from? Resume-based files in `src/data`; GitHub snapshot code is kept but not rendered.
- Why remove the chatbot? Product decision: simpler site, no API key or runtime cost.

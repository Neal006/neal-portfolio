# Neal Daftary Portfolio, Explained

## 1. Simple version
Imagine an old TV with a shelf of VHS tapes in front of it. Each tape is one of my projects. You slide along the shelf with the arrow keys, a swipe or the mouse wheel, and the label on the front tells you what is on it. Press Enter on the tape in the middle and it "plays": you land on a page with the full story of that project. The other pages are also TV things: the profile is teletext, experience is a VCR you rewind through, open source is a radio dial you tune, and contact is a remote control. The screen has scanlines, film grain and a rolling bar like a real tube TV, and a switch turns the picture black and white.

## 2. Technical version
- Mascot (mini Neal): pixel art stored as rows of characters, turned into one SVG path per colour; five frames (idle, blink, two walk steps, wave). Motion is written straight to the DOM in `requestAnimationFrame`, only while moving, scaled by frame time so speed is the same at 60 and 120 Hz; React does not re-render per frame. Trade-off: hand-drawn pixel art rather than a generated illustration, which keeps it tiny, sharp and editable. Limits: on small phones the walking strip is short, and there is no off switch.
- Framework: Next.js 16 App Router. Pages are static (SSG). Only the tape deck, header counter, clock and B&W switch are client components.
- Home `/`: `Deck.tsx` keeps one `active` index. Every tape is a button placed with CSS variables `--o` (signed offset from the centre, wrapped around the ring) and `--a` (its absolute value); a single `transform` with `translate3d` and `rotateY` plus `perspective` on the stage makes the cover-flow look. No WebGL, no animation library: the cost is a handful of transforms.
- Input: keydown (arrows, Enter), pointer drag (70 px per step), wheel (50 px threshold, 400 ms cooldown), tap. Enter always plays the centre tape. Reduced motion skips the zoom.
- Look: fixed overlays (`.crt` scanlines, grain, rolling bar, `.glass` with an outer box-shadow that rounds the corners) all `pointer-events: none`. B&W is `filter: grayscale(1)` on `html`, remembered in localStorage and restored by an inline pre-paint script to avoid a flash.
- Loader: a CSS `@property --n` integer animates 0 to 100; `counter()` prints it and it drives the tick bar. After it lifts, `data-done` lets later page reveals skip the intro delay.
- Content: `profile.ts` (resume) and `projects.ts` (six featured projects) are the single source for every page. Blog posts are unchanged.
- Profile (teletext): five channels rendered on the server; the client only toggles which is visible. The "typing in" effect is a CSS delay per line.
- Experience (VCR): one role at a time, sorted by start month (`parsePeriod`). Rewind and forward buttons, tape segments, arrow keys and swipe.
- No-scroll rule: `useFit` binary-searches the font size until `scrollHeight <= clientHeight`, and re-runs on resize, font load and content change. Trade-off: long content gets smaller text (about 12px at worst, on a 320px phone); the alternative, sub-pages, was rejected to keep one click per topic.
- Open source (tuner): the dial is a real `<input type="range">` (keyboard and screen reader support for free). Signal strength is `1 - distance/46` to the nearest station and drives the static's opacity and the text skew.
- Contact (remote): state is the selected channel; OK is a real link, so it works with middle click and without popup blockers.
- Page changes: `template.tsx` remounts per route and plays a 0.32 s static overlay.
- Responsive: tape size is a root token (`--tw`); phones anchor the caption under the tape, short landscape screens keep only the title. Verified with headless Chromium from 320 to 1920 px.
- Removed: the AI chat assistant (UI, `/api/chat`, prompt), Lenis smooth scroll and the old editorial sections.

### Stack choices
- CSS 3D over three.js/OGL: much smaller bundle and no GPU risk on phones; the trade-off is less realistic lighting.
- CSS-only loader over a JS counter: works before hydration and cannot desync.
- useSyncExternalStore for clock, counter and B&W: no setState in effects, SSR-safe snapshots.

### Run and test
`npm install`, `npm run dev`; `npm test`, `npx eslint src scripts`, `npx tsc --noEmit`, `npm run build`.

## 3. Likely developer questions
- Why four different metaphors? Each fits its data: paged facts (teletext), a career to play back (VCR), a set of sources to browse (dial), a few destinations (remote). One visual world keeps them coherent.
- What if someone does not get the metaphor? Every page has a one-line instruction, and all content is also reachable by plain click or tap (chips on the dial, colour keys on teletext).
- Why a TV? It makes the project list the hero and keeps the page to one screen with a clear interaction. The rest (profile, details) is conventional scrolling pages.
- Is it accessible? Tapes are real buttons with labels, the carousel has a live region and instructions, reduced motion disables the loader, flicker and zoom, and focus rings stay visible.
- Why no WebGL? See stack choices; cost and robustness.
- Where does the data come from? Resume-based files in `src/data`; GitHub snapshot code is kept but not rendered.
- Why remove the chatbot? Product decision: simpler site, no API key or runtime cost.

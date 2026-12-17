"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { FRAMES, toPaths, type FrameName } from "@/lib/mascot/frames";

const SPRITES = (Object.keys(FRAMES) as FrameName[]).map((name) => ({ name, paths: toPaths(FRAMES[name]) }));

const lineFor = (path: string): string => {
  if (path === "/") return "Hi, I'm mini Neal. Pick a tape!";
  if (path === "/profile") return "Colour keys change the channel.";
  if (path === "/experience") return "Rewind through my roles.";
  if (path === "/open-source") return "Turn the dial to tune in.";
  if (path === "/contact") return "Pick a channel, then press OK.";
  if (path.startsWith("/work/")) return "Good tape. Scroll for the story.";
  return "I'm right here.";
};

const EDGE = 12; // px kept free at the screen edges
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/**
 * A mini Neal who follows the visitor: he walks towards the pointer or tap, moves along as the page is scrolled
 * or a tape, channel or station changes, and waves on every new page. Purely decorative: it never takes clicks.
 * All motion is written straight to the DOM so React never re-renders per frame.
 */
export default function Mascot() {
  const root = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLSpanElement>(null);
  const api = useRef<{ greet: (line: string) => void }>(null);
  const firstPath = useRef(true);
  const path = usePathname();

  useEffect(() => {
    const el = root.current!;
    const say = bubble.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let x = 0;
    let target = 0;
    let raf = 0;
    let last = 0;
    let waveUntil = 0;
    let sayTimer: ReturnType<typeof setTimeout>;
    let blinkTimer: ReturnType<typeof setTimeout>;

    /** His walking strip: from just right of the footer links to the right edge. */
    const runway = (): [number, number] => {
      const max = innerWidth - el.offsetWidth - EDGE;
      const links = [...document.querySelectorAll(".foot > *")].map((n) => n.getBoundingClientRect().right);
      return [Math.min(max, Math.max(EDGE, ...links.map((r) => r + 10))), max];
    };
    const place = () => {
      el.style.transform = `translate3d(${Math.round(x)}px,0,0)`;
      el.dataset.side = x > innerWidth / 2 ? "right" : "left";
    };
    const tick = (now: number) => {
      const dx = target - x;
      const moving = Math.abs(dx) > 1;
      const frames = last ? clamp((now - last) / 16.7, 0.5, 3) : 1; // same walking speed at 30, 60 or 120 Hz
      last = now;
      if (moving) x += still.matches ? dx : Math.sign(dx) * Math.min(Math.abs(dx), clamp(Math.abs(dx) * 0.12, 1, 18) * frames);
      else x = target;
      el.dataset.frame = moving && !still.matches ? (Math.floor(now / 130) % 2 ? "walkA" : "walkB") : now < waveUntil ? "wave" : "idle";
      place();
      raf = moving || now < waveUntil ? requestAnimationFrame(tick) : 0;
      if (!raf) last = 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const goTo = (px: number) => {
      target = clamp(px, ...runway());
      kick();
    };
    const goProgress = (p: number) => {
      const [lo, hi] = runway();
      goTo(lo + p * (hi - lo));
    };

    // The bubble never stays in the way: any click, tap, key or scroll puts it away.
    const hush = () => delete say.dataset.on;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") goTo(e.clientX - el.offsetWidth / 2);
    };
    const onDown = (e: PointerEvent) => {
      hush();
      const r = el.getBoundingClientRect();
      if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
        el.classList.remove("hop");
        void el.offsetWidth; // restart the hop
        el.classList.add("hop");
        waveUntil = performance.now() + 900;
        kick();
      } else if (e.pointerType !== "mouse") goTo(e.clientX - el.offsetWidth / 2);
    };
    const onScroll = () => {
      hush();
      const max = document.documentElement.scrollHeight - innerHeight;
      if (max > 0) goProgress(scrollY / max);
    };
    const onProgress = (e: Event) => goProgress((e as CustomEvent<number>).detail);
    const onResize = () => goTo(target);
    const blink = () => {
      if (!raf && !still.matches) {
        el.dataset.frame = "blink";
        setTimeout(() => !raf && (el.dataset.frame = "idle"), 140);
      }
      blinkTimer = setTimeout(blink, 2600 + Math.random() * 2600);
    };

    api.current = {
      greet: (line) => {
        say.textContent = line;
        say.dataset.on = "";
        waveUntil = performance.now() + 1400;
        goTo(target);
        clearTimeout(sayTimer);
        sayTimer = setTimeout(hush, 3000);
      },
    };

    x = target = runway()[1];
    place();
    blinkTimer = setTimeout(blink, 2600);
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("pointerdown", onDown, { passive: true });
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onResize);
    addEventListener("nd:progress", onProgress);
    addEventListener("keydown", hush);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(sayTimer);
      clearTimeout(blinkTimer);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerdown", onDown);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onResize);
      removeEventListener("nd:progress", onProgress);
      removeEventListener("keydown", hush);
    };
  }, []);

  useEffect(() => {
    // Wait out the loader on the first page, and the channel-change static afterwards.
    const id = setTimeout(
      () => {
        firstPath.current = false;
        api.current?.greet(lineFor(path));
      },
      firstPath.current ? 2300 : 450,
    );
    return () => clearTimeout(id);
  }, [path]);

  return (
    <>
      <div className="mascot-floor" aria-hidden="true" />
      <div className="mascot" ref={root} data-frame="idle" aria-hidden="true">
        <span className="mascot-say" ref={bubble} />
        <svg viewBox="0 0 26 34" shapeRendering="crispEdges">
          {SPRITES.map((s) => (
            <g key={s.name} data-f={s.name}>
              {s.paths.map((p) => (
                <path key={p.fill} d={p.d} fill={p.fill} />
              ))}
            </g>
          ))}
        </svg>
      </div>
    </>
  );
}

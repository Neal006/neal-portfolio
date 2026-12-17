"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { reportProgress } from "@/lib/mascot/progress";
import Rv from "./Rv";
import TvFooter from "./TvFooter";

export interface Tape {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  year: number;
  repo: string | null;
  color: string;
}

const DRAG_STEP = 70; // px of horizontal drag per tape
const WHEEL_STEP = 50;
const WHEEL_COOLDOWN = 400; // ms

export default function Deck({ tapes }: { tapes: Tape[] }) {
  const n = tapes.length;
  const router = useRouter();
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const drag = useRef({ x: 0, down: false, moved: false });
  const wheel = useRef({ acc: 0, at: 0 });

  const go = (d: number) => setActive((a) => (a + d + n) % n);
  useEffect(() => reportProgress(active, n), [active, n]);
  const play = () => {
    if (open) return;
    setOpen(true);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => router.push(`/work/${tapes[active].slug}`), still ? 0 : 450);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "Enter" && !(e.target as HTMLElement).closest("a")) {
        e.preventDefault(); // Enter always plays the centre tape, even if a side tape has focus
        play();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const offset = (i: number) => {
    let o = (i - active) % n;
    if (o > n / 2) o -= n;
    else if (o <= -n / 2) o += n;
    return o;
  };
  const t = tapes[active];

  return (
    <>
      <div
        className="deck"
        data-open={open ? "" : undefined}
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects"
        aria-describedby="deck-help"
        onPointerDown={(e) => (drag.current = { x: e.clientX, down: true, moved: false })}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d.down) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > DRAG_STEP) {
            go(dx < 0 ? 1 : -1);
            d.x = e.clientX;
            d.moved = true;
          }
        }}
        onPointerUp={() => (drag.current.down = false)}
        onPointerCancel={() => (drag.current.down = false)}
        onWheel={(e) => {
          const w = wheel.current;
          w.acc += Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
          if (Math.abs(w.acc) > WHEEL_STEP && Date.now() - w.at > WHEEL_COOLDOWN) {
            go(w.acc > 0 ? 1 : -1);
            w.acc = 0;
            w.at = Date.now();
          }
        }}
      >
        <p id="deck-help" className="sr-only">
          Use the left and right arrow keys to move between projects, and Enter to open the one in the centre.
        </p>
        <div className="stage">
          {tapes.map((p, i) => {
            const o = offset(i);
            const a = Math.abs(o);
            return (
              <button
                key={p.slug}
                type="button"
                className="tape"
                aria-label={`${p.title}, tape ${i + 1} of ${n}`}
                aria-current={o === 0}
                tabIndex={o === 0 ? 0 : -1}
                data-active={o === 0 ? "" : undefined}
                data-hide={a >= 3 ? "" : undefined}
                style={{ "--o": o, "--a": a, "--c": p.color } as CSSProperties}
                onClick={() => {
                  if (drag.current.moved) return void (drag.current.moved = false);
                  if (o === 0) play();
                  else setActive(i);
                }}
              >
                <span className="tape-body">
                  <span className="tape-window">
                    <i className="reel" />
                    <i className="reel" />
                  </span>
                  <span className="tape-label">
                    <span className="tape-no">
                      <span>{String(i + 1).padStart(3, "0")}</span>
                      <span>SP · {p.year}</span>
                    </span>
                    <span className="tape-title">{p.title}</span>
                    <span className="tape-sub">
                      <span>{p.category}</span>
                      <span>Neal Daftary</span>
                    </span>
                  </span>
                  <i className="tape-bars" />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="hint ui">
        <Rv d={8}>← → drag · enter to play</Rv>
      </p>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {t.title}
      </p>
      <section className="caption">
        <h1 className="caption-name">
          <Rv d={6}>
            <Link href={`/work/${t.slug}`} tabIndex={-1} draggable={false} aria-label={t.title}>
              <span className="swap" key={t.slug}>
                <span className="swap-i">{t.title}</span>
              </span>
            </Link>
          </Rv>
        </h1>
        <Rv d={7} className="caption-desc">
          <span className="swap" key={t.slug}>
            <span className="swap-i" style={{ "--d": 1 } as CSSProperties}>
              {t.tagline}
            </span>
          </span>
        </Rv>
        <Rv d={8} className="caption-tag ui">
          <span className="swap" key={t.slug}>
            <span className="swap-i" style={{ "--d": 2 } as CSSProperties}>
              {t.category} • {t.year}
            </span>
          </span>
        </Rv>
      </section>
      <TvFooter source={t.repo} />
    </>
  );
}

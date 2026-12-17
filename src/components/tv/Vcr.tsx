"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { reportProgress } from "@/lib/mascot/progress";
import { monthLabel } from "@/lib/timeline";
import { useFit } from "./useFit";

export interface Reel {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  points: string[];
  stack: string[];
  start: number;
  color: string;
}

const SWIPE = 60; // px

/** Career playback: one role on screen at a time; rewind or forward through them. `reels` are oldest first. */
export default function Vcr({ reels }: { reels: Reel[] }) {
  const n = reels.length;
  const [i, setI] = useState(n - 1);
  const go = (k: number) => setI(Math.min(n - 1, Math.max(0, k)));
  const fit = useFit<HTMLDivElement>(10, 21);
  const downX = useRef<number | null>(null);
  const r = reels[i];
  useEffect(() => reportProgress(i, n), [i, n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowLeft") go(i - 1);
      else if (e.key === "ArrowRight") go(i + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="vcr" style={{ "--c": r.color } as CSSProperties}>
      <div
        className="vcr-screen"
        aria-live="polite"
        onPointerDown={(e) => (downX.current = e.clientX)}
        onPointerUp={(e) => {
          const dx = downX.current === null ? 0 : e.clientX - downX.current;
          downX.current = null;
          if (Math.abs(dx) > SWIPE) go(dx < 0 ? i + 1 : i - 1);
        }}
      >
        <p className="vcr-osd" aria-hidden="true">
          <span>{r.current ? <span className="rec">● REC</span> : "▶ PLAY"}</span>
          <span>
            {monthLabel(r.start)} | {i + 1}/{n}
          </span>
        </p>
        <div className="vcr-fit" ref={fit}>
          <article className="vcr-card" key={r.id}>
            <h2>{r.company}</h2>
            <p className="vcr-role">{r.role}</p>
            <p className="vcr-when">
              {r.period} • {r.location}
            </p>
            <ul className="bullets">
              {r.points.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            {r.stack.length > 0 && <p className="vcr-stack">{r.stack.join(" · ")}</p>}
          </article>
        </div>
      </div>

      <div className="vcr-deck">
        <button type="button" className="vcr-btn" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Earlier role">
          ◀◀
        </button>
        <div className="vcr-tape" role="group" aria-label="Roles, oldest to newest">
          {reels.map((x, k) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={k === i}
              aria-label={`${x.company}, ${x.period}`}
              style={{ "--c": x.color } as CSSProperties}
              onClick={() => go(k)}
            >
              <i />
              <span>{monthLabel(x.start)}</span>
            </button>
          ))}
        </div>
        <button type="button" className="vcr-btn" onClick={() => go(i + 1)} disabled={i === n - 1} aria-label="Later role">
          ▶▶
        </button>
      </div>
    </div>
  );
}

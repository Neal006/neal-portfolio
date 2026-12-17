"use client";
import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { reportProgress } from "@/lib/mascot/progress";
import { useFit } from "./useFit";

export interface TtPage {
  no: number;
  title: string;
  /** Fastext key colour. */
  key: "red" | "green" | "yellow" | "cyan" | "magenta";
  content: ReactNode;
}

const stampFmt = new Intl.DateTimeFormat("en-GB", {
  weekday: "short", day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZone: "Asia/Kolkata",
});
const tick = (cb: () => void) => {
  const id = setInterval(cb, 1000);
  return () => clearInterval(id);
};
const Stamp = () => <>{useSyncExternalStore(tick, () => stampFmt.format(new Date()).replace(",", ""), () => "")}</>;

/** A teletext service: numbered pages, colour "fastext" keys, arrow keys and 1..n. Each page is scaled to fit the screen. */
export default function Teletext({ pages }: { pages: TtPage[] }) {
  const [i, setI] = useState(0);
  const n = pages.length;
  const go = (k: number) => setI(((k % n) + n) % n);
  const screen = useFit<HTMLDivElement>(10, 30);
  useEffect(() => reportProgress(i, n), [i, n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowRight") go(i + 1);
      else if (e.key === "ArrowLeft") go(i - 1);
      else if (/^[1-9]$/.test(e.key) && Number(e.key) <= n) go(Number(e.key) - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="tt" role="region" aria-label="Profile, teletext pages">
      <div className="tt-top" aria-hidden="true">
        <span className="c-w">P{pages[i].no}</span>
        <span className="c-y">NDTEXT {pages[i].no}</span>
        <span className="c-c tt-stamp">
          <Stamp />
        </span>
      </div>
      <div className="tt-screen" ref={screen}>
        {pages.map((p, k) => (
          <div key={p.no} className="tt-page" hidden={k !== i}>
            {p.content}
          </div>
        ))}
      </div>
      <div className="tt-keys" role="group" aria-label="Pages">
        {pages.map((p, k) => (
          <button key={p.no} type="button" className="tt-key" data-k={p.key} aria-current={k === i ? "page" : undefined} onClick={() => go(k)}>
            {p.title}
          </button>
        ))}
      </div>
      <p className="tt-help ui" aria-hidden="true">
        ← → or 1–{n} to change page
      </p>
    </div>
  );
}

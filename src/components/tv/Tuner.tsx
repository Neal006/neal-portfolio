"use client";
import { useEffect, useState, type CSSProperties } from "react";
import { reportProgress } from "@/lib/mascot/progress";

export interface Station {
  org: string;
  project: string;
  summary: string;
  prs: { number: number; url: string }[];
}

const MAX = 1000; // dial units
const LOCK = 46; // distance from a station (units) at which the signal is gone; stations are ~100 apart
const pad = (n: number) => String(n + 1).padStart(2, "0");

/** Radio-style dial: every upstream project is a station. Drag between them and you hear static; land on one and it comes in. */
export default function Tuner({ stations, merged, orgs }: { stations: Station[]; merged: number; orgs: number }) {
  const n = stations.length;
  const at = (i: number) => Math.round(60 + (i * (MAX - 120)) / Math.max(1, n - 1));
  const [pos, setPos] = useState(at(0));

  let near = 0;
  for (let i = 1; i < n; i++) if (Math.abs(at(i) - pos) < Math.abs(at(near) - pos)) near = i;
  const lock = Math.max(0, 1 - Math.abs(at(near) - pos) / LOCK);
  const s = stations[near];
  const locked = lock > 0.5;
  const mhz = (88 + pos * 0.02).toFixed(1);
  useEffect(() => reportProgress(pos, MAX + 1), [pos]);

  const step = (dir: 1 | -1) => {
    const idx = dir > 0 ? stations.findIndex((_, i) => at(i) > pos + 1) : stations.map((_, i) => i).reverse().find((i) => at(i) < pos - 1);
    if (idx !== undefined && idx >= 0) setPos(at(idx));
  };

  return (
    <div className="tuner" style={{ "--lock": lock.toFixed(2) } as CSSProperties}>
      <div className="tuner-screen" aria-live="polite">
        <div className="tuner-static" aria-hidden="true" />
        {locked ? (
          <div className="tuner-detail" key={near}>
            <p className="ui kicker">
              CH {pad(near)} • {s.org} • {mhz} MHz
            </p>
            <h2 className="np-title">{s.project}</h2>
            <p className="copy">{s.summary}</p>
            <p className="ui tuner-prs">
              {s.prs.map((p) => (
                <a key={p.number} className="ln" href={p.url} target="_blank" rel="noopener noreferrer">
                  #{p.number} ↗
                </a>
              ))}
            </p>
          </div>
        ) : (
          <p className="tuner-search" aria-hidden="true">
            SEARCHING<span className="caret" />
          </p>
        )}
      </div>

      <div className="dial">
        <div className="dial-scale" aria-hidden="true">
          {stations.map((st, i) => (
            <i key={st.project} className="dial-st" data-on={i === near && locked ? "" : undefined} style={{ left: `${at(i) / 10}%` }}>
              {pad(i)}
            </i>
          ))}
          <b className="dial-needle" style={{ left: `${pos / 10}%` }} />
        </div>
        <input
          className="dial-input"
          type="range"
          min={0}
          max={MAX}
          step={1}
          value={pos}
          aria-label="Tune the dial between upstream projects"
          aria-valuetext={locked ? `${s.project}, ${s.org}` : "Static, between stations"}
          onChange={(e) => setPos(Number(e.target.value))}
          onPointerUp={() => setPos(at(near))}
          onKeyDown={(e) => {
            const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0;
            if (!dir) return;
            e.preventDefault();
            step(dir);
          }}
        />
        <p className="dial-read ui">
          <span>{mhz} MHz</span>
          <span>
            {merged} merged PRs • {orgs} orgs
          </span>
        </p>
      </div>

      <ul className="tuner-list ui" aria-label="Stations">
        {stations.map((st, i) => (
          <li key={st.project}>
            <button type="button" className="chip" aria-pressed={i === near && locked} onClick={() => setPos(at(i))}>
              {pad(i)} {st.project}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

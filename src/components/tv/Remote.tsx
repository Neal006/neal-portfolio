"use client";
import { useEffect, useRef, useState } from "react";

export interface Channel {
  name: string;
  /** Text shown on screen, e.g. the address or handle. */
  target: string;
  href: string;
  external?: boolean;
}

/** Contact as a TV remote: keys 1..n pick a channel, the on-screen display shows where it goes, OK opens it, COPY copies the email. */
export default function Remote({ channels, email }: { channels: Channel[]; email: string }) {
  const [sel, setSel] = useState(0);
  const [tx, setTx] = useState(0); // bumps on every key press to replay the IR blink
  const [note, setNote] = useState("");
  const ok = useRef<HTMLAnchorElement>(null);
  const noteTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const c = channels[sel];

  const press = (i: number) => {
    setSel(i);
    setTx((t) => t + 1);
    setNote("");
  };
  const copy = async () => {
    setTx((t) => t + 1);
    try {
      await navigator.clipboard.writeText(email);
      setNote("COPIED");
    } catch {
      setNote("COPY FAILED, SELECT THE ADDRESS");
    }
    clearTimeout(noteTimer.current);
    noteTimer.current = setTimeout(() => setNote(""), 2200);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (/^[1-9]$/.test(e.key) && Number(e.key) <= channels.length) press(Number(e.key) - 1);
      // Enter on a focused link or button already does its own thing.
      else if (e.key === "Enter" && !(e.target as HTMLElement).closest("a,button")) ok.current?.click();
      else if (e.key.toLowerCase() === "c") void copy();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="remote-wrap">
      <div className="tvbox" aria-live="polite">
        <div className="bars" aria-hidden="true" />
        <div className="osd" key={sel}>
          <p className="osd-ch">CH {String(sel + 1).padStart(2, "0")}</p>
          <p className="osd-name">{c.name}</p>
          <p className="osd-target">{c.target}</p>
        </div>
        <p className="osd-foot">{note || "▶ PLAY"}</p>
      </div>

      <div className="remote" role="group" aria-label="Remote control">
        <i className="remote-led" key={tx} aria-hidden="true" />
        <div className="remote-keys">
          {channels.map((ch, i) => (
            <button key={ch.name} type="button" className="rk" aria-pressed={i === sel} onClick={() => press(i)}>
              <b>{i + 1}</b>
              <span>{ch.name}</span>
            </button>
          ))}
        </div>
        <div className="remote-row">
          <button type="button" className="rk rk-sm" onClick={() => void copy()}>
            <span>Copy email</span>
          </button>
          <a
            ref={ok}
            className="rk rk-ok"
            href={c.href}
            {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            onClick={() => setTx((t) => t + 1)}
          >
            OK ↗
          </a>
        </div>
        <p className="remote-help ui" aria-hidden="true">
          Keys 1–{channels.length} • Enter opens • C copies
        </p>
      </div>
    </div>
  );
}

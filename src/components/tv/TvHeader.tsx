"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import Rv from "./Rv";

const t0 = typeof window === "undefined" ? 0 : Date.now();
const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 1000);
  return () => clearInterval(id);
};
const seconds = () => Math.floor((Date.now() - t0) / 1000);
const pad = (n: number) => String(n).padStart(2, "0");

/** Tape counter: HH:MM:SS since the page was opened. */
function Counter() {
  const s = useSyncExternalStore(subscribe, seconds, () => 0);
  return <span>{`${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`}</span>;
}

export default function TvHeader() {
  const path = usePathname();
  const cur = (href: string) => (path === href ? ("page" as const) : undefined);
  return (
    <header className="head ui">
      <Link href="/" className="logo" aria-label="Neal Daftary, home">
        <Rv d={0}>
          <span className="logo-mark">ND</span>
        </Rv>
        <Rv d={1}>
          <i className="logo-rule" />
        </Rv>
        <Rv d={1}>
          <span className="logo-meta">
            <span>Year</span>
            <span>2026</span>
          </span>
        </Rv>
      </Link>
      <Rv d={2} className="counter">
        <Counter />
      </Rv>
      <Rv d={3} className="home">
        <Link href="/" className="ln" aria-current={cur("/")}>
          Home
        </Link>
      </Rv>
      <nav className="nav" aria-label="Primary">
        <Rv d={5}>
          <Link href="/profile" className="ln" aria-current={cur("/profile")}>
            Profile
          </Link>
        </Rv>
        <Rv d={5}>
          <Link href="/profile#open-source" className="ln">
            Open Source
          </Link>
        </Rv>
        <Rv d={5}>
          <a href="/profile#contact" className="ln">
            Contact
          </a>
        </Rv>
      </nav>
    </header>
  );
}

"use client";
import { useEffect, useRef } from "react";

/** The 0→100 count and bar are pure CSS. This only flags `data-done` so later page reveals skip the intro delay. */
export default function Loader() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const s = getComputedStyle(el);
    // Already finished (slow hydration) or disabled (reduced motion): the animationend will never reach us.
    if (s.display === "none" || s.visibility === "hidden") el.dataset.done = "";
  }, []);
  return (
    <div
      ref={ref}
      className="loader"
      role="status"
      aria-label="Loading"
      onAnimationEnd={(e) => {
        if (e.animationName === "loader-out") e.currentTarget.dataset.done = "";
      }}
    >
      <p className="loader-label">Loading</p>
      <p className="loader-count" aria-hidden="true" />
      <div className="loader-bar" aria-hidden="true">
        <i className="loader-ticks" />
        <i className="loader-dashes" />
      </div>
    </div>
  );
}

import type { CSSProperties, ReactNode } from "react";

/* Server-safe teletext building blocks. `i` is the line number: lines appear top-down like a page being received. */
type Color = "w" | "y" | "c" | "g" | "m" | "r";
const at = (i: number) => ({ "--i": i }) as CSSProperties;

export const L = ({ i, c = "w", children }: { i: number; c?: Color; children: ReactNode }) => (
  <p className={`tt-l c-${c}`} style={at(i)}>
    {children}
  </p>
);

/** Double-height title on a solid colour bar. */
export const H = ({ i, c = "c", children }: { i: number; c?: Color; children: ReactNode }) => (
  <h2 className={`tt-h bg-${c}`} style={at(i)}>
    {children}
  </h2>
);

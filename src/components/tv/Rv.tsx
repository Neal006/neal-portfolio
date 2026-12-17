import type { CSSProperties, ReactNode } from "react";

/** Line-reveal wrapper: content rises out of a clip, staggered by `d` (x70ms). */
export default function Rv({ d = 0, className = "", children }: { d?: number; className?: string; children: ReactNode }) {
  return (
    <span className={`rv ${className}`}>
      <span className="rv-i" style={{ "--d": d } as CSSProperties}>
        {children}
      </span>
    </span>
  );
}

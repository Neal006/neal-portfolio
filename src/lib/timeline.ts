const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** A span on a month axis: `start` inclusive, `end` exclusive, in months since year 0. */
export interface Span {
  start: number;
  end: number;
}

const monthIndex = (mon: string, year: string): number => {
  const m = MONTHS.indexOf(mon);
  if (m < 0) throw new Error(`Unknown month "${mon}"`);
  return Number(year) * 12 + m;
};

/** Parses "Dec 2025 – Present" or "Aug 2026 – Oct 2026"; the end month is included in the span. */
export function parsePeriod(period: string, now: Date): Span {
  const m = /^([A-Z][a-z]{2}) (\d{4}) [–-] (?:Present|([A-Z][a-z]{2}) (\d{4}))$/.exec(period.trim());
  if (!m) throw new Error(`Unrecognised period "${period}"`);
  const start = monthIndex(m[1], m[2]);
  const end = m[3] ? monthIndex(m[3], m[4]) + 1 : now.getFullYear() * 12 + now.getMonth() + 1;
  if (end <= start) throw new Error(`Period "${period}" ends before it starts`);
  return { start, end };
}

/** "DEC 25" style label for a month index. */
export const monthLabel = (i: number): string => `${MONTHS[i % 12].toUpperCase()} ${String(Math.floor(i / 12) % 100).padStart(2, "0")}`;

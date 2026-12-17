import { describe, expect, it } from "vitest";
import { monthLabel, parsePeriod } from "./timeline";

const now = new Date(2026, 11, 17); // Dec 2026

describe("parsePeriod", () => {
  it("includes the end month", () => {
    const s = parsePeriod("Aug 2026 – Oct 2026", now);
    expect(s.end - s.start).toBe(3);
  });
  it("runs open-ended roles to the current month", () => {
    const s = parsePeriod("Dec 2025 – Present", now);
    expect(s.end - s.start).toBe(13);
  });
  it("accepts a plain hyphen", () => {
    expect(parsePeriod("Jun 2025 - Sep 2025", now).end - parsePeriod("Jun 2025 - Sep 2025", now).start).toBe(4);
  });
  it("rejects bad input and backwards spans", () => {
    expect(() => parsePeriod("2024 – 2028", now)).toThrow();
    expect(() => parsePeriod("Foo 2025 – Present", now)).toThrow();
    expect(() => parsePeriod("Oct 2026 – Aug 2026", now)).toThrow();
  });
});

describe("monthLabel", () => {
  it("formats month and two-digit year", () => {
    expect(monthLabel(2025 * 12 + 11)).toBe("DEC 25");
  });
});

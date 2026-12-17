/** Tells the mascot how far through the current page the visitor is (tape, channel, role, station). */
export function reportProgress(index: number, count: number): void {
  window.dispatchEvent(new CustomEvent("nd:progress", { detail: count > 1 ? index / (count - 1) : 0 }));
}

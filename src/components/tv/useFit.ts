import { useLayoutEffect, useRef } from "react";

/**
 * Sets the element's font size to the largest value (between min and max px) at which its content fits without scrolling.
 * The element's own size must come from the layout, and its content must be sized in em/ch.
 */
export function useFit<T extends HTMLElement>(min: number, max: number) {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const box = ref.current;
    if (!box) return;
    const fit = () => {
      let lo = min;
      let hi = max;
      while (hi - lo > 0.25) {
        const mid = (lo + hi) / 2;
        box.style.fontSize = `${mid}px`;
        if (box.scrollHeight > box.clientHeight + 1) hi = mid;
        else lo = mid;
      }
      box.style.fontSize = `${lo}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    void document.fonts.ready.then(fit);
    return () => ro.disconnect();
  }); // every render: the content may have changed
  return ref;
}

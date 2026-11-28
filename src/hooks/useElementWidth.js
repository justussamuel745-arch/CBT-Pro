import { useLayoutEffect, useState } from 'react';

/* Tracks the rendered width (px) of the element behind `ref`, clamped to
   [min, max]. Used for widgets that need a numeric width, e.g. the Google
   button (200–400px), so they stay responsive when the viewport changes. */
export function useElementWidth(ref, { min = 0, max = Infinity, initial = 0 } = {}) {
  const [width, setWidth] = useState(initial);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const next = Math.min(max, Math.max(min, Math.round(el.getBoundingClientRect().width)));
      setWidth((prev) => (prev === next ? prev : next));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, min, max]);

  return width;
}

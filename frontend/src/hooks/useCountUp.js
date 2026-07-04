import { useEffect, useRef, useState } from "react";

/**
 * Counts a number up from 0 to `end` when the element enters the viewport.
 * Returns [ref, value] where you attach ref to the visible element.
 */
export default function useCountUp(end, { duration = 1400, decimals = 0 } = {}) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const startTime = performance.now();
            const tick = (t) => {
              const p = Math.min(1, (t - startTime) / duration);
              const eased = 1 - Math.pow(1 - p, 3);
              const next = eased * end;
              setValue(decimals ? Number(next.toFixed(decimals)) : Math.round(next));
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
            io.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [end, duration, decimals]);

  return [ref, value];
}

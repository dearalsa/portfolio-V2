import { useEffect, useRef, useState } from 'react';

/**
 * Bi-directional scroll reveal: flips to true when the element enters the viewport
 * and back to false when it leaves (scrolling up OR down), so the animation replays.
 * The observed node must NOT be the animated node (avoids transform-induced flicker).
 */
export function useScrollReveal<T extends Element>(rootMargin = '0px 0px -8% 0px') {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.08,
      rootMargin,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return [ref, visible] as const;
}

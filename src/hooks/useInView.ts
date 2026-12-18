import { useEffect, useRef, useState } from 'react';

export interface UseInViewOptions extends IntersectionObserverInit {
  once?: boolean;
}

/** Returns a ref + boolean tracking whether the element is inside the viewport */
export function useInView<T extends Element>(options: UseInViewOptions = { threshold: 0.15 }) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined');
  const once = options.once ?? true;

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const { once: _once, ...ioOptions } = options;
    const io = new IntersectionObserver(([entry]) => {
      if (once) {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      } else {
        setInView(entry.isIntersecting);
      }
    }, ioOptions);
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [once]);

  return [ref, inView] as const;
}

import { useCallback, useEffect, useRef, useState } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function delayAfter(text: string, count: number) {
  const prev = text[count - 1];
  let d = 34 + ((count * 53) % 7) * 7; // 34-76 ms per huruf
  if (prev === ' ') d += 60; // jeda antar kata 
  if (prev === '’' || prev === "'") d += 40; // jeda tanda petik 
  return d;
}

interface Options {
  enabled?: boolean;
  startDelay?: number;
}

export function useTypewriter(text: string, { enabled = true, startDelay = 350 }: Options = {}) {
  const [count, setCount] = useState(() => (prefersReducedMotion() ? text.length : 0));
  const timer = useRef<number | undefined>(undefined);

  const skip = useCallback(() => {
    window.clearTimeout(timer.current);
    setCount(text.length);
  }, [text]);

  useEffect(() => {
    if (!enabled || count >= text.length) return;
    const wait = count === 0 ? startDelay : delayAfter(text, count);
    timer.current = window.setTimeout(() => setCount((c) => c + 1), wait);
    return () => window.clearTimeout(timer.current);
  }, [enabled, count, text, startDelay]);

  return { text: text.slice(0, count), done: count >= text.length, skip };
}
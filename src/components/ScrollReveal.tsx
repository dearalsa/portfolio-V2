import type { CSSProperties, ReactNode } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './ScrollReveal.css';

interface Props {
  className?: string;
  delay?: number;
  variant?: 'up' | 'left' | 'right' | 'zoom';
  children: ReactNode;
}

/** Re-playing reveal (in on scroll down, out on scroll up). Outer node = observed, inner = animated. */
export function ScrollReveal({ className = '', delay = 0, variant = 'up', children }: Props) {
  const [ref, visible] = useScrollReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={className}>
      <div
        className={`sr sr--${variant} ${visible ? 'is-in' : ''}`}
        style={{ '--sr-delay': `${delay}ms` } as CSSProperties}
      >
        {children}
      </div>
    </div>
  );
}

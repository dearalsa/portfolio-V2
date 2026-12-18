import { useEffect, useRef, useState } from 'react';
import cursorIdle from '../assets/cursor-idle.png';
import cursorHover from '../assets/cursor-hover.png';
import './CatCursor.css';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label, summary, .works__card, .cfolder__layer--front, .certs__card';

export function CatCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);

  const cursorRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: -100, y: -100 });
  const current = useRef({ x: -100, y: -100 });
  const hasMoved = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncEnabled = () => {
      const fine = mq.matches;
      setEnabled(fine);
      document.documentElement.classList.toggle('has-cat-cursor', fine);
    };
    syncEnabled();

    mq.addEventListener('change', syncEnabled);

    const onTouchStart = () => {
      setEnabled(false);
      setVisible(false);
      document.documentElement.classList.remove('has-cat-cursor');
    };
    window.addEventListener('touchstart', onTouchStart, { passive: true, once: true });

    return () => {
      mq.removeEventListener('change', syncEnabled);
      window.removeEventListener('touchstart', onTouchStart);
      document.documentElement.classList.remove('has-cat-cursor');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;
    let lastTime = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        setVisible(false);
        return;
      }

      target.current.x = e.clientX;
      target.current.y = e.clientY;

      if (!hasMoved.current) {
        hasMoved.current = true;
        current.current.x = e.clientX;
        current.current.y = e.clientY;
      }
      setVisible(true);

      const el = e.target instanceof Element ? e.target : null;
      setInteractive(Boolean(el?.closest(INTERACTIVE_SELECTOR)));
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') setPressed(true);
    };
    const onPointerUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const factor = 1 - Math.exp(-36 * dt);
      const dx = target.current.x - current.current.x;
      const dy = target.current.y - current.current.y;
      current.current.x += dx * factor;
      current.current.y += dy * factor;

      const tilt = Math.max(-10, Math.min(10, dx * 0.25));

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${current.current.x.toFixed(2)}px, ${current.current.y.toFixed(2)}px, 0) rotate(${tilt.toFixed(2)}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    window.addEventListener('blur', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('blur', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      className={[
        'cat-cursor',
        visible ? 'is-visible' : '',
        interactive ? 'is-interactive' : '',
        pressed ? 'is-pressed' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      aria-hidden="true"
    >
      <div className="cat-cursor__inner">
        <img
          src={cursorIdle}
          alt=""
          className="cat-cursor__img cat-cursor__img--idle"
          draggable={false}
        />
        <img
          src={cursorHover}
          alt=""
          className="cat-cursor__img cat-cursor__img--hover"
          draggable={false}
        />
      </div>
    </div>
  );
}
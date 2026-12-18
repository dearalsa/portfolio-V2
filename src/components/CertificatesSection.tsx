import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from 'react';

import { createPortal } from 'react-dom';
import { certificates, type Certificate } from '../data/profile';
import { CloseIcon } from './Icons';
import { ScrollReveal } from './ScrollReveal';
import './CertificatesSection.css';

const STEP_DEG = 15;
const SPEED = 0.28;
const MIN_SLOTS = 15;
const CLOSE_DURATION = 400;

const mod = (n: number, m: number) => ((n % m) + m) % m;

const cardClass = (cert: Certificate) =>
  `cert-slide ${cert.image ? 'cert-slide--image' : `cert-slide--${cert.tone ?? 'pink'}`}`;

function CardFace({ cert }: { cert: Certificate }) {
  if (cert.image) {
    return (
      <img
        className="cert-slide__img"
        src={cert.image}
        alt={`${cert.title}, ${cert.issuer}`}
        draggable={false}
      />
    );
  }

  const heading = (
    <h3 className="cert-slide__title">{cert.title}</h3>
  );

  const issuer = (
    <span className="cert-slide__issuer">{cert.issuer}</span>
  );

  let body = (
    <div className="cert-slide__main">
      {heading}
      {issuer}
    </div>
  );

  if (cert.tone === 'dark' && cert.lines) {
    body = (
      <div>
        <span className="cert-slide__sub">{cert.title}</span>

        <ol className="cert-slide__stack">
          {cert.lines.map((line, i) => (
            <li key={`${line}-${i}`}>
              <span>{i + 1}</span>
              {line}
            </li>
          ))}
        </ol>
      </div>
    );
  } else if (cert.tone === 'light' && cert.lines) {
    body = (
      <div className="cert-slide__split">
        <div>
          {heading}

          <ul className="cert-slide__rows">
            {cert.lines.map((line, i) => (
              <li key={`${line}-${i}`}>{line}</li>
            ))}
          </ul>
        </div>

        <div className="cert-slide__frame" aria-hidden="true">
          {cert.number}
        </div>
      </div>
    );
  } else if (cert.tone === 'metrics') {
    body = (
      <div className="cert-slide__metrics">
        <div className="cert-slide__main">
          {heading}
          {issuer}
        </div>

        <div className="cert-slide__swatches" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
    );
  }

  return (
    <div className="cert-slide__face">
      {cert.tone === 'pink' && (
        <span className="cert-slide__num" aria-hidden="true">
          {cert.accentWord}
        </span>
      )}

      {cert.tone === 'watermark' && (
        <span className="cert-slide__word" aria-hidden="true">
          {cert.accentWord}
        </span>
      )}

      <header className="cert-slide__meta">
        <span>{cert.category}</span>
        <span>{cert.year}</span>
      </header>

      {body}

      <footer className="cert-slide__meta">
        <span>Putri Salsabila</span>
        <span>Certificate</span>
      </footer>
    </div>
  );
}

export function CertificatesSection() {
  const slots = useMemo(() => {
    const n = certificates.length;

    if (!n) return [];

    const total = Math.ceil(Math.max(MIN_SLOTS, n) / n) * n;

    return Array.from(
      { length: total },
      (_, i) => certificates[i % n]
    );
  }, []);

  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [shown, setShown] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const modalOpen = useRef(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const drag = useRef({
    active: false,
    moved: false,
    x: 0,
    y: 0,
    lastX: 0,
    lastY: 0,
    time: 0,
    fling: 0,
  });

  const target = useRef(0);
  const speed = useRef(0);

  /* Modal state */
  useEffect(() => {
    modalOpen.current = openIndex !== null;
  }, [openIndex]);

  /* Cleanup timer */
  useEffect(() => {
    return () => {
      if (closeTimer.current !== null) {
        clearTimeout(closeTimer.current);
      }
    };
  }, []);

  /* Carousel animation */
  useEffect(() => {
    const stage = stageRef.current;
    const total = slots.length;

    if (!stage || !total) return;

    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let visible = false;
    let frame = 0;
    let previous = performance.now();
    let current = target.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;

        if (entry.intersectionRatio >= 0.15) {
          setShown(true);
        } else if (!entry.isIntersecting) {
          setShown(false);
        }
      },
      { threshold: [0, 0.15] }
    );

    observer.observe(stage);

    const render = (now: number) => {
      frame = requestAnimationFrame(render);

      const delta = Math.max(
        0,
        Math.min((now - previous) / 1000, 0.05)
      );

      previous = now;

      if (!visible) return;

      if (!drag.current.active) {
        const paused =
          reduced ||
          modalOpen.current ||
          stage.querySelector(':focus-visible') !== null;

        speed.current +=
          ((paused ? 0 : SPEED) - speed.current) *
          (1 - Math.exp(-2.5 * delta));

        target.current += speed.current * delta;
      }

      current +=
        (target.current - current) *
        (1 - Math.exp(-10 * delta));

      slotRefs.current.forEach((el, i) => {
        if (!el) return;

        const offset =
          mod(i + current + total / 2, total) - total / 2;

        const deg = offset * STEP_DEG;

        el.style.visibility =
          Math.abs(deg) > 75 ? 'hidden' : 'visible';

        el.style.zIndex = String(
          1000 + Math.round(deg)
        );

        el.style.transform =
          `rotate(${deg.toFixed(3)}deg) translateX(var(--radius))`;
      });
    };

    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [slots]);

  /* Close modal with smooth exit */
  const close = useCallback(() => {
    if (isClosing || openIndex === null) return;

    setIsClosing(true);

    closeTimer.current = setTimeout(() => {
      setOpenIndex(null);
      setIsClosing(false);
      closeTimer.current = null;
    }, CLOSE_DURATION);
  }, [isClosing, openIndex]);

  /* Previous / Next */
  const shift = useCallback(
    (dir: 1 | -1) => {
      if (isClosing) return;

      setSlideDirection(dir);

      setOpenIndex((i) =>
        i === null
          ? i
          : mod(i + dir, certificates.length)
      );
    },
    [isClosing]
  );

  const isOpen = openIndex !== null;

  /* Modal keyboard and body scroll */
  useEffect(() => {
    if (!isOpen) return;

    const overflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close();
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        shift(1);
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        shift(-1);
      }
    };

    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, close, shift]);

  /* Drag interaction */
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;

    drag.current = {
      active: true,
      moved: false,
      x: e.clientX,
      y: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      time: e.timeStamp,
      fling: 0,
    };
  };

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;

    if (!d.active) return;

    if (!d.moved) {
      if (
        Math.hypot(
          e.clientX - d.x,
          e.clientY - d.y
        ) < 6
      ) {
        return;
      }

      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }

    const dx = e.clientX - d.lastX;

    const dy =
      e.pointerType === 'mouse'
        ? e.clientY - d.lastY
        : 0;

    const step =
      (dx + dy) /
      (
        e.currentTarget.clientWidth < 700
          ? e.currentTarget.clientWidth * 0.34
          : 190
      );

    const elapsed =
      Math.max(e.timeStamp - d.time, 8) / 1000;

    target.current += step;
    d.fling = step / elapsed;

    d.lastX = e.clientX;
    d.lastY = e.clientY;
    d.time = e.timeStamp;
  };

  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;

    if (!d.active) return;

    d.active = false;

    const recent =
      d.moved && e.timeStamp - d.time < 100;

    speed.current = recent
      ? Math.max(-6, Math.min(6, d.fling))
      : 0;
  };

  /* Open certificate */
  const openCard = (cert: Certificate) => {
    if (drag.current.moved) {
      drag.current.moved = false;
      return;
    }

    if (closeTimer.current !== null) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }

    setIsClosing(false);
    setSlideDirection(1);
    setOpenIndex(certificates.indexOf(cert));
  };

  const openCert =
    openIndex === null
      ? null
      : certificates[openIndex];

  return (
    <section
      id="certificates"
      className="certs"
      aria-label="Certificates"
    >
      <ScrollReveal className="certs__head" variant="up">
        <h2 className="certs__title">
          Certificates
        </h2>
      </ScrollReveal>

      <div
        ref={stageRef}
        className={`certs__stage ${shown ? 'is-in' : ''}`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerLeave={onUp}
      >
        {slots.map((cert, i) => (
          <div
            key={i}
            ref={(el) => {
              slotRefs.current[i] = el;
            }}
            className="certs__slot"
            style={{
              '--delay': `${
                Math.max(
                  0,
                  mod(i + slots.length / 2, slots.length) -
                    slots.length / 2 +
                    4
                ) * 90
              }ms`,
            } as CSSProperties}
          >
            <article
              className={cardClass(cert)}
              role="button"
              tabIndex={i < certificates.length ? 0 : -1}
              aria-label={`Open ${cert.title}, ${cert.issuer}`}
              onClick={() => openCard(cert)}
              onKeyDown={(e) => {
                if (e.key !== 'Enter' && e.key !== ' ') return;

                e.preventDefault();
                openCard(cert);
              }}
            >
              <CardFace cert={cert} />
            </article>
          </div>
        ))}

        <div
          className="certs__footer"
          aria-hidden="true"
        >
          <span>＋</span>
          <span>Putri Salsabila</span>
          <span>Certificates</span>
        </div>
      </div>

      {/* Certificate modal */}
      {openCert &&
        createPortal(
          <div
            className={`certs-modal ${
              isClosing ? 'is-closing' : ''
            }`}
            role="dialog"
            aria-modal="true"
            aria-label={openCert.title}
            onClick={close}
          >
            <div
              className="certs-modal__box"
              onClick={(e) => e.stopPropagation()}
            >
              <article
                key={openIndex}
                className={`
                  ${cardClass(openCert)}
                  cert-slide--modal
                  ${
                    slideDirection === 1
                      ? 'is-next'
                      : 'is-previous'
                  }
                `}
              >
                <CardFace cert={openCert} />
              </article>

              <div className="certs-modal__bar">
                <button
                  type="button"
                  aria-label="Previous certificate"
                  onClick={() => shift(-1)}
                  disabled={isClosing}
                >
                  ←
                </button>

                <button
                  type="button"
                  aria-label="Close certificate"
                  onClick={close}
                  autoFocus
                  disabled={isClosing}
                >
                  <CloseIcon />
                </button>

                {openCert.href && (
                  <a
                    href={openCert.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View
                  </a>
                )}

                <button
                  type="button"
                  aria-label="Next certificate"
                  onClick={() => shift(1)}
                  disabled={isClosing}
                >
                  →
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

export default CertificatesSection;
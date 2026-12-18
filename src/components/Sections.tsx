import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { createPortal } from 'react-dom';
import {
  FiChevronLeft,
  FiChevronRight,
  FiGithub,
  FiGlobe,
  FiInstagram,
  FiMaximize2,
  FiPlay,
  FiX,
} from 'react-icons/fi';
import { profile } from '../data/profile';
import { ScrollReveal } from './ScrollReveal';

import cover1Img from '../assets/images/cover-1.png';
import cover1FullImg from '../assets/images/cover-1-full-image.jpg';
import cover2Img from '../assets/images/cover-2.png';
import cover2FullImg from '../assets/images/cover-2-full-image.png';
import cover3Img from '../assets/images/cover-3.png';
import cover3FullImg from '../assets/images/cover-3-full-image.png';
import cover4Img from '../assets/images/cover-4.png';
import cover4FullImg from '../assets/images/cover-4-full-image.png';
import cover5Img from '../assets/images/cover-5.png';
import cover5FullImg from '../assets/images/cover-5-full-image.png';
import cover6WebImg from '../assets/images/cover-6-website.png';
import cover7WebImg from '../assets/images/cover-7-website.png';
import cover8WebImg from '../assets/images/cover-8-website.png';
import cover9WebImg from '../assets/images/cover-9-website.png';
import cover10WebImg from '../assets/images/cover-10-website.png';
import cover11WebImg from '../assets/images/cover-11-website.png';
import cover12Img from '../assets/images/cover-12.png';
import cover12FullImg from '../assets/images/cover-12-full-image.png';
import cover13Img from '../assets/images/cover-13.png';
import cover13FullVideo from '../assets/images/cover-13-full-video.mp4';

import './Sections.css';

const CURRENT_YEAR = new Date().getFullYear();

export interface WorkItem {
  id: number;
  kind: 'image' | 'video' | 'website';
  title: string;
  description: string;
  tags: readonly string[];
  cover: string;
  fullImage?: string;
  fullVideo?: string;
  igUrl?: string;
  webUrl?: string;
  repoUrl?: string;
}

/* Daftar Project */
const WORK_ITEMS: readonly WorkItem[] = [
  {
    id: 1,
    kind: 'image',
    title: 'PROJECT 01',
    description: 'Scholarship educational design',
    tags: ['GRAPHIC DESIGN', 'SOCIAL MEDIA'],
    cover: cover1Img,
    fullImage: cover1FullImg,
    igUrl: 'https://www.instagram.com/p/DVLWcnrkrux/?utm_source=ig_web_copy_link&lqvp=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==_',
  },
  {
    id: 2,
    kind: 'image',
    title: 'PROJECT 02',
    description: 'STAR method essay writing guide',
    tags: ['GRAPHIC DESIGN', 'SOCIAL MEDIA'],
    cover: cover2Img,
    fullImage: cover2FullImg,
    igUrl: 'https://www.instagram.com/p/DVBEcSLEoDR/?utm_source=ig_web_copy_link&cnvx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
  },
  {
    id: 3,
    kind: 'image',
    title: 'PROJECT 03',
    description: 'Hard-sell promotional design for Otosite',
    tags: ['BRANDING', 'VISUAL CREATIVE'],
    cover: cover3Img,
    fullImage: cover3FullImg,
  },
  {
    id: 4,
    kind: 'image',
    title: 'PROJECT 04',
    description: 'Soft-sell meme marketing design for Otosite',
    tags: ['BRANDING', 'VISUAL CREATIVE'],
    cover: cover4Img,
    fullImage: cover4FullImg,
  },
  {
    id: 5,
    kind: 'image',
    title: 'PROJECT 05',
    description: 'IT terms educational design',
    tags: ['GRAPHIC DESIGN', 'EDUCATION'],
    cover: cover5Img,
    fullImage: cover5FullImg,
  },
  {
    id: 6,
    kind: 'website',
    title: 'WEBSITE PROJECT 06',
    description: 'Item borrowing & return web app',
    tags: ['Laravel', 'React', 'Tailwind', 'MySQL'],
    cover: cover6WebImg,
    repoUrl: 'https://github.com/dearalsa/laravel-dashboard-crud',
  },
  {
    id: 7,
    kind: 'website',
    title: 'WEBSITE PROJECT 07',
    description: 'Coffee shop website & management system for Tamu Kopi',
    tags: ['Laravel', 'React', 'Tailwind', 'MySQL', 'Railway'],
    cover: cover7WebImg,
    webUrl: 'https://github.com/dearalsa',
    repoUrl: 'https://github.com/dearalsa/tamu-kopi',
  },
  {
    id: 8,
    kind: 'website',
    title: 'WEBSITE PROJECT 08',
    description: 'Mental health awareness & support website',
    tags: ['HTML', 'CSS', 'Javasript'],
    cover: cover8WebImg,
    webUrl: 'https://dearalsa.github.io/for-arah-remaja/',
    repoUrl: 'https://github.com/dearalsa/for-arah-remaja',
  },
  {
    id: 9,
    kind: 'website',
    title: 'WEBSITE PROJECT 09',
    description: 'Interactive Al-Quran reader & audio web app',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Vercel'],
    cover: cover9WebImg,
    webUrl: 'https://qread-website.vercel.app/',
    repoUrl: 'https://github.com/dearalsa/qread-website',
  },
  {
    id: 10,
    kind: 'website',
    title: 'WEBSITE PROJECT 10',
    description: 'Simple product landing page for a local snack shop',
    tags: ['HTML', 'CSS', 'Javascript', 'Netlify'],
    cover: cover10WebImg,
    webUrl: 'https://the-licious.netlify.app/',
  },
  {
    id: 11,
    kind: 'website',
    title: 'WEBSITE PROJECT 11',
    description: 'Simple bookshelf web app with CRUD functionality',
    tags: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
    cover: cover11WebImg,
    webUrl: 'https://dearalsa.github.io/personal-library/',
    repoUrl: 'https://github.com/dearalsa/personal-library',
  },
  {
    id: 12,
    kind: 'image',
    title: 'PROJECT 12',
    description: 'Islamic educational infographic design',
    tags: ['INFOGRAPHIC', 'EDUCATION'],
    cover: cover12Img,
    fullImage: cover12FullImg,
  },
  {
    id: 13,
    kind: 'video',
    title: 'PROJECT 13',
    description: 'Educational motion video for Otosite',
    tags: ['MOTION', 'REMOTION'],
    cover: cover13Img,
    fullVideo: cover13FullVideo,
  },
];

function normalizeDeg(deg: number) {
  return ((((deg + 180) % 360) + 360) % 360) - 180;
}

export function Projects() {
  const slotCount = WORK_ITEMS.length;
  const stepDeg = 360 / slotCount;

  const [activeIndex, setActiveIndex] = useState(0);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const [mediaDimensions, setMediaDimensions] = useState<{ w: number; h: number } | null>(null);
  const [dragging, setDragging] = useState(false);

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wheelRef = useRef<HTMLDivElement>(null);

  const currentAngle = useRef(0);
  const targetAngle = useRef(0);
  const isPaused = useRef(false);
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragStartAngle = useRef(0);
  const dragMoved = useRef(0);
  const lastActiveRef = useRef(0);

  const rotateToSlot = useCallback(
    (slotIdx: number) => {
      const desired = -slotIdx * stepDeg;
      const diff = normalizeDeg(desired - targetAngle.current);
      targetAngle.current += diff;
    },
    [stepDeg]
  );

  const openMediaModal = (index: number) => {
    const item = WORK_ITEMS[index];
    if (!item) return;
    if ((item.kind === 'image' && item.fullImage) || (item.kind === 'video' && item.fullVideo)) {
      rotateToSlot(index);
      setMediaDimensions(null);
      setModalIndex(index);
    }
  };

  const closeModal = () => {
    setModalIndex(null);
  };

  // Navigasi antar project yang memiliki fullImage atau fullVideo saja
  const stepMediaModal = useCallback(
    (dir: 1 | -1) => {
      if (modalIndex === null) return;
      const mediaIndices = WORK_ITEMS.map((item, idx) =>
        (item.kind === 'image' && item.fullImage) || (item.kind === 'video' && item.fullVideo)
          ? idx
          : -1
      ).filter((idx) => idx !== -1);

      const pos = mediaIndices.indexOf(modalIndex);
      if (pos === -1) return;

      const nextIdx = mediaIndices[(pos + dir + mediaIndices.length) % mediaIndices.length];
      setMediaDimensions(null);
      setModalIndex(nextIdx);
      rotateToSlot(nextIdx);
    },
    [modalIndex, rotateToSlot]
  );

  const handleCardClick = (index: number) => {
    const item = WORK_ITEMS[index];
    if (!item) return;

    if ((item.kind === 'image' && item.fullImage) || (item.kind === 'video' && item.fullVideo)) {
      openMediaModal(index);
      return;
    }

    // Jika project website: putar ke tengah jika belum aktif, atau buka webUrl/repoUrl jika sudah di tengah
    if (index !== activeIndex) {
      rotateToSlot(index);
    } else if (item.webUrl) {
      window.open(item.webUrl, '_blank', 'noopener,noreferrer');
    } else if (item.repoUrl) {
      window.open(item.repoUrl, '_blank', 'noopener,noreferrer');
    }
  };

  // Animasi putaran roda
  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!reducedMotion && !isPaused.current && !isDragging.current && modalIndex === null) {
        targetAngle.current -= 7.5 * dt;
      }

      const ease = 1 - Math.exp(-9 * dt);
      currentAngle.current += (targetAngle.current - currentAngle.current) * ease;

      const wheelWidth = wheelRef.current?.offsetWidth ?? 994;
      const isMobile = wheelWidth < 640;
      const radius = isMobile ? Math.max(210, wheelWidth * 0.62) : Math.min(450, wheelWidth * 0.45);

      let closestSlot = 0;
      let minAbsAngle = Infinity;

      for (let i = 0; i < slotCount; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const deg = normalizeDeg(currentAngle.current + i * stepDeg);
        const absDeg = Math.abs(deg);

        if (absDeg < minAbsAngle) {
          minAbsAngle = absDeg;
          closestSlot = i;
        }

        if (absDeg > 96) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          continue;
        }

        const rad = (deg * Math.PI) / 180;
        const x = radius * Math.sin(rad);
        const y = radius * (1 - Math.cos(rad));
        const scale = 1 - Math.min(absDeg / 180, 0.22) * 0.35;
        const fade = absDeg > 78 ? Math.max(0, 1 - (absDeg - 78) / 18) : 1;

        el.style.opacity = String(fade);
        el.style.pointerEvents = fade > 0.2 ? 'auto' : 'none';
        el.style.zIndex = String(30 - Math.round(absDeg));
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${deg.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      }

      if (closestSlot !== lastActiveRef.current) {
        lastActiveRef.current = closestSlot;
        setActiveIndex(closestSlot);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [slotCount, stepDeg, modalIndex]);

  // Shortcut keyboard saat modal terbuka
  useEffect(() => {
    if (modalIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowRight') stepMediaModal(1);
      if (e.key === 'ArrowLeft') stepMediaModal(-1);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalIndex, stepMediaModal]);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    isDragging.current = true;
    setDragging(true);
    dragStartX.current = e.clientX;
    dragStartAngle.current = targetAngle.current;
    dragMoved.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    const dx = e.clientX - dragStartX.current;
    dragMoved.current = Math.abs(dx);
    targetAngle.current = dragStartAngle.current + dx * 0.16;
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    isDragging.current = false;
    setDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const nearestStep = Math.round(targetAngle.current / stepDeg) * stepDeg;
    targetAngle.current = nearestStep;
  };

  const activeProject = WORK_ITEMS[activeIndex] ?? WORK_ITEMS[0];
  const activeIgUrl = activeProject.igUrl?.trim();
  const modalProject = modalIndex !== null ? WORK_ITEMS[modalIndex] : null;
  const hasModalMedia =
    modalProject &&
    ((modalProject.kind === 'image' && Boolean(modalProject.fullImage)) ||
      (modalProject.kind === 'video' && Boolean(modalProject.fullVideo)));

  const buildScallopedArc = () => {
    const cx = 500;
    const cy = 530;
    const r = 345;
    const waves = 28;
    const startDeg = -68;
    const endDeg = 68;
    const totalDeg = endDeg - startDeg;
    const step = totalDeg / waves;

    let d = '';
    for (let i = 0; i <= waves; i++) {
      const a = ((startDeg + i * step) * Math.PI) / 180;
      const x = cx + r * Math.sin(a);
      const y = cy - r * Math.cos(a);
      if (i === 0) {
        d += `M ${x.toFixed(1)} ${y.toFixed(1)}`;
      } else {
        const midA = ((startDeg + (i - 0.5) * step) * Math.PI) / 180;
        const ctrlR = r + 9;
        const cx2 = cx + ctrlR * Math.sin(midA);
        const cy2 = cy - ctrlR * Math.cos(midA);
        d += ` Q ${cx2.toFixed(1)} ${cy2.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
      }
    }
    return d;
  };

  return (
    <section
      id="projects"
      className="works"
      aria-label="My Work"
      onMouseEnter={() => {
        isPaused.current = true;
      }}
      onMouseLeave={() => {
        isPaused.current = false;
      }}
    >
      <ScrollReveal variant="up">
        <div
          ref={wheelRef}
          className={`works__stage ${dragging ? 'is-dragging' : ''}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <svg className="works__arc" viewBox="0 0 1000 440" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <path d={buildScallopedArc()} />
          </svg>

          <div className="works__track">
            {WORK_ITEMS.map((item, i) => {
              const isCenter = i === activeIndex;
              const isWeb = item.kind === 'website';
              const isVideo = item.kind === 'video';
              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  className="works__slot"
                >
                  <article
                    className={`works__card ${isCenter ? 'is-center' : ''}`}
                    role="button"
                    tabIndex={0}
                    aria-label={
                      isWeb
                        ? `${item.title} — Website Project`
                        : isVideo
                          ? `Play video of ${item.title}`
                          : `Open full image of ${item.title}`
                    }
                    onClick={() => {
                      if (dragMoved.current < 6) {
                        handleCardClick(i);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleCardClick(i);
                      }
                    }}
                  >
                    <img
                      src={item.cover}
                      alt={item.title}
                      className="works__card-img"
                      loading="lazy"
                      draggable={false}
                    />
                  </article>
                </div>
              );
            })}
          </div>

          <div className="works__center">
            <h2 className="works__title">My Work</h2>
          </div>
        </div>
      </ScrollReveal>

      {/* Baris Detail Proyek Aktif */}
      <ScrollReveal delay={120} variant="up">
        <div className="works__details" key={activeIndex}>
          <div className="works__col">
            <span className="works__col-label">
              PROJECT {String(activeIndex + 1).padStart(2, '0')}/{String(slotCount).padStart(2, '0')}
            </span>
            <h3 className="works__col-heading">{activeProject.title}</h3>
          </div>

          <div className="works__col">
            <span className="works__col-label">OVERVIEW</span>
            <p className="works__col-text works__col-text--overview">{activeProject.description}</p>
          </div>

          <div className="works__col">
            <span className="works__col-label">CATEGORY</span>
            <p className="works__col-text">{activeProject.tags.join(' · ')}</p>
          </div>

          <div className="works__col works__col--actions">
            <div className="works__actions-row">
              {activeProject.kind === 'website' ? (
                <>
                  {activeProject.repoUrl && (
                    <a
                      href={activeProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub Repository"
                      className="works__icon-btn"
                    >
                      <FiGithub />
                    </a>
                  )}
                  {activeProject.webUrl && (
                    <a
                      href={activeProject.webUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Live Website"
                      className="works__icon-btn"
                    >
                      <FiGlobe />
                    </a>
                  )}
                </>
              ) : (
                <>
                  {activeIgUrl && (
                    <a
                      href={activeIgUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram Post"
                      className="works__icon-btn"
                    >
                      <FiInstagram />
                    </a>
                  )}
                  {(activeProject.fullImage || activeProject.fullVideo) && (
                    <button
                      type="button"
                      className="works__icon-btn"
                      aria-label={
                        activeProject.kind === 'video' ? 'Play full video' : 'View full image'
                      }
                      onClick={() => openMediaModal(activeIndex)}
                    >
                      {activeProject.kind === 'video' ? <FiPlay /> : <FiMaximize2 />}
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Pop-up Full Image / Video */}
      {modalProject &&
        hasModalMedia &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="works-modal"
            role="dialog"
            aria-modal="true"
            aria-label={modalProject.title}
            onClick={closeModal}
          >
            <div className="works-modal__box" onClick={(e) => e.stopPropagation()}>
              <header className="works-modal__header">
                <div className="works-modal__heading">
                  <span className="works-modal__count">
                    {String(modalProject.id).padStart(2, '0')} / {String(slotCount).padStart(2, '0')}
                  </span>
                  <h3 className="works-modal__title">{modalProject.title}</h3>
                  {mediaDimensions && (
                    <span className="works-modal__dim">
                      {mediaDimensions.w} × {mediaDimensions.h}px
                    </span>
                  )}
                </div>

                <div className="works-modal__header-actions">
                  <button
                    type="button"
                    className="works-modal__close"
                    aria-label="Close modal"
                    onClick={closeModal}
                  >
                    <FiX />
                  </button>
                </div>
              </header>

              <div className="works-modal__stage">
                <button
                  type="button"
                  className="works-modal__nav works-modal__nav--prev"
                  aria-label="Previous media"
                  onClick={() => stepMediaModal(-1)}
                >
                  <FiChevronLeft />
                </button>

                {modalProject.kind === 'video' && modalProject.fullVideo ? (
                  <video
                    key={modalProject.fullVideo}
                    src={modalProject.fullVideo}
                    poster={modalProject.cover}
                    className="works-modal__img"
                    controls
                    autoPlay
                    playsInline
                    onLoadedMetadata={(e) => {
                      const video = e.currentTarget;
                      setMediaDimensions({ w: video.videoWidth, h: video.videoHeight });
                    }}
                  />
                ) : (
                  <img
                    src={modalProject.fullImage}
                    alt={modalProject.title}
                    className="works-modal__img"
                    draggable={false}
                    onLoad={(e) => {
                      const img = e.currentTarget;
                      setMediaDimensions({ w: img.naturalWidth, h: img.naturalHeight });
                    }}
                  />
                )}

                <button
                  type="button"
                  className="works-modal__nav works-modal__nav--next"
                  aria-label="Next media"
                  onClick={() => stepMediaModal(1)}
                >
                  <FiChevronRight />
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <span>© {CURRENT_YEAR} {profile.name}</span>
    </footer>
  );
}
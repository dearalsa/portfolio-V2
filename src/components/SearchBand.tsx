import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import { profile } from '../data/profile';
import { useInView } from '../hooks/useInView';
import { useTypewriter } from '../hooks/useTypewriter';
import { scrollToId } from '../utils/scroll';
import { SearchIcon } from './Icons';
import './SearchBand.css';

export function SearchBand() {
  const inputRef = useRef<HTMLInputElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);

  // typing starts when the bar is on screen 
  const [sectionRef, inView] = useInView<HTMLElement>({ threshold: 0.6 });
  const { text: typed, done, skip } = useTypewriter(profile.searchText, { enabled: inView });

  const [manual, setManual] = useState<string | null>(null); 
  const [caretGone, setCaretGone] = useState(false);
  const [caretX, setCaretX] = useState(0);

  const value = manual ?? typed;
  const typing = manual === null && !done;

  // caret follows the end of the typed text (measured with a hidden span using the same font)
  useLayoutEffect(() => {
    if (measureRef.current) setCaretX(measureRef.current.getBoundingClientRect().width);
  }, [value]);

  // after typing ends, the caret blinks a few times, then fades out
  useEffect(() => {
    if (!done) return;
    const t = window.setTimeout(() => setCaretGone(true), 2600);
    return () => window.clearTimeout(t);
  }, [done]);

  const takeOver = () => {
    skip(); // visitor interacts mid-typing → finish instantly
    setCaretGone(true);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    inputRef.current?.blur();
    scrollToId('about');
  };

  return (
    <section className="band" aria-label="Search" ref={sectionRef}>
      <form className="band__form" role="search" onSubmit={onSubmit}>
        <div className="band__field">
          <input
            ref={inputRef}
            className="band__input"
            type="search"
            value={value}
            readOnly={typing}
            onChange={(e) => setManual(e.target.value)}
            aria-label="Search"
            autoComplete="off"
            spellCheck={false}
            onPointerDown={takeOver}
            onFocus={(e) => {
              takeOver();
              const el = e.currentTarget;
              requestAnimationFrame(() => el.select());
            }}
          />
          <span className="band__measure" ref={measureRef} aria-hidden="true">{value}</span>
          <span
            className={`band__caret ${typing || !inView ? 'is-typing' : ''} ${caretGone ? 'is-gone' : ''}`}
            style={{ '--caret-x': `${caretX}px` } as CSSProperties}
            aria-hidden="true"
          />
        </div>
        <button className="band__submit" type="submit" aria-label="Search">
          <SearchIcon />
        </button>
      </form>
      <span className="band__name" aria-hidden="true">{profile.name}</span>
    </section>
  );
}
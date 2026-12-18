import { useState } from 'react';
import { profile } from '../data/profile';
import { scrollToId } from '../utils/scroll';
import starImg from '../assets/images/star.webp';
import portraitImg from '../assets/images/portrait.webp';
import './Hero.css';

const wideModules = import.meta.glob<string>('../assets/images/portrait-wide.{webp,jpg,jpeg,png}', {
  eager: true,
  import: 'default',
});
const portraitWide = Object.values(wideModules)[0];

export function Hero() {
  const [spinning, setSpinning] = useState(false);

  return (
    <section id="home" className="hero">
      <h1 className="hero__name" aria-label={profile.name}>
        <span className="hero__first" aria-hidden="true">{profile.firstName}</span>
        <span className="hero__last" aria-hidden="true">{profile.lastName}</span>
      </h1>

      <button
        type="button"
        className={`hero__star ${spinning ? 'is-spinning' : ''}`}
        aria-label="Decorative star"
        onClick={() => setSpinning(true)}
        onAnimationEnd={(e) => e.animationName === 'star-spin' && setSpinning(false)}
      >
        <img src={starImg} alt="" width={694} height={700} draggable={false} />
      </button>

      <div className="hero__play">
        <button type="button" className="hero__play-btn" onClick={() => scrollToId('about')}>
          PLAY
        </button>
        <button type="button" className="hero__tap" onClick={() => scrollToId('about')}>
          tap to know more about me
        </button>
      </div>

      <figure className={`hero__frame ${portraitWide ? 'has-wide-photo' : ''}`}>
        <div className="hero__photo">
          <picture>
            {portraitWide && <source media="(max-width: 899px)" srcSet={portraitWide} />}
            <img src={portraitImg} alt={`Portrait of ${profile.name}`} width={1200} height={1600} fetchPriority="high" />
          </picture>
        </div>
      </figure>
    </section>
  );
}
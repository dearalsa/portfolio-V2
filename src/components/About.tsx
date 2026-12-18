import { profile, socials } from '../data/profile';
import { Chips } from './Chips';
import { GithubIcon, InstagramIcon } from './Icons';
import { ScrollReveal } from './ScrollReveal';
import cutoutImg from '../assets/images/cutout.webp';
import bubbleImg from '../assets/images/bubble.webp';
import './About.css';

const iconFor = { github: GithubIcon, instagram: InstagramIcon } as const;

export function About() {
  return (
    <section id="about" className="about">
      <ScrollReveal variant="up">
        <div className="about__card">
          <img
            className="about__cutout"
            src={cutoutImg}
            alt={`${profile.name} standing`}
            width={464}
            height={1800}
            loading="lazy"
          />
          <div className="about__bubble">
            <img src={bubbleImg} alt="" width={900} height={692} loading="lazy" />
            <p>
              {profile.greeting[0]}
              <br />
              {profile.greeting[1]}
            </p>
          </div>
        </div>
      </ScrollReveal>

      <div className="about__content">
        <ScrollReveal delay={100} variant="up">
          <Chips items={profile.nicknames} />
        </ScrollReveal>

        <ScrollReveal delay={200} variant="up">
          <div className="about__bio">
            <p>{profile.bio}</p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={300} variant="up" className="about__platform-wrap">
          <div className="about__platform">
            <ul className="about__socials">
              {socials.map((s) => {
                const Icon = iconFor[s.id];
                return (
                  <li key={s.id}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                    >
                      <Icon />
                    </a>
                  </li>
                );
              })}
            </ul>
            <span className="about__platform-label">{profile.platformLabel}</span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
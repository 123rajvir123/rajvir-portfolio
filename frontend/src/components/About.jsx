import { useState } from 'react';
import {
  ArrowUpRight,
  ChartNoAxesCombined,
  GraduationCap,
  Layers,
  MapPin,
  Puzzle,
  Sparkles,
  Terminal,
} from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import TiltCard from './TiltCard.jsx';
import { portfolio } from '../data/portfolio.js';

const HIGHLIGHT_ICONS = {
  layers: Layers,
  chart: ChartNoAxesCombined,
  puzzle: Puzzle,
};

function ProfileAvatar() {
  const [imageFailed, setImageFailed] = useState(false);
  const imageUrl = portfolio.profileImage?.trim();
  const showImage = Boolean(imageUrl) && !imageFailed;

  return (
    <div className="about-avatar">
      <span className="about-avatar__halo" aria-hidden="true" />
      <span className="about-avatar__orbit about-avatar__orbit--one" aria-hidden="true" />
      <span className="about-avatar__orbit about-avatar__orbit--two" aria-hidden="true" />

      {showImage ? (
        <img
          src={imageUrl}
          alt={`${portfolio.name}, ${portfolio.profession}`}
          className="about-avatar__photo"
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div
          className="about-avatar__monogram"
          role="img"
          aria-label={`${portfolio.name} monogram avatar. Add a profile photo in src/data/portfolio.js to replace it.`}
        >
          <span className="about-avatar__ring" aria-hidden="true" />
          <span className="about-avatar__initials">RK</span>
          <span className="about-avatar__tag about-avatar__tag--top">
            <Terminal size={12} aria-hidden="true" />
            MERN
          </span>
          <span className="about-avatar__tag about-avatar__tag--right">DS</span>
          <span className="about-avatar__tag about-avatar__tag--bottom">&lt;/&gt;</span>
        </div>
      )}
    </div>
  );
}

export default function About() {
  const { about } = portfolio;

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="site-container">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          id="about-title"
          title={
            <>
              Turning curiosity into{' '}
              <span className="text-gradient">clean, useful software.</span>
            </>
          }
          description="A final-year Computer Science Engineering student who enjoys building full-stack experiences, exploring data science and computer vision, and solving real problems with code."
        />

        <div className="about-grid">
          <Reveal className="about-profile-wrap" y={28}>
            <TiltCard maxTilt={5} className="about-profile glass-panel">
              <div className="about-profile__top">
                <span className="about-profile__label">
                  <span className="status-dot" aria-hidden="true" />
                  Profile
                </span>
                <span className="about-profile__id">RK / 01</span>
              </div>

              <ProfileAvatar />

              <div className="about-profile__info">
                <h3 className="about-profile__name">{portfolio.name}</h3>
                <p className="about-profile__role">{portfolio.role}</p>
                <div className="about-profile__meta">
                  <span>
                    <MapPin size={14} aria-hidden="true" />
                    {portfolio.location}
                  </span>
                  <span>
                    <GraduationCap size={14} aria-hidden="true" />
                    CSE Student
                  </span>
                </div>
              </div>

              <div className="about-profile__footer">
                <span>{portfolio.availability}</span>
                <a href="#contact" aria-label="Jump to the contact section">
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </TiltCard>
          </Reveal>

          <div className="about-content">
            {about.paragraphs.map((paragraph, index) => (
              <Reveal key={index} delay={index * 0.08} y={22}>
                <p className={index === 0 ? 'about-content__lead' : 'about-content__text'}>
                  {paragraph}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.24} y={22}>
              <div className="about-mindset">
                {about.mindset.map((entry, index) => (
                  <div key={entry.label} className="about-mindset__item">
                    <span className="about-mindset__index">{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h4>{entry.label}</h4>
                      <p>{entry.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <div className="about-highlights">
          {about.highlights.map((highlight, index) => {
            const Icon = HIGHLIGHT_ICONS[highlight.icon] || Sparkles;
            return (
              <Reveal key={highlight.id} delay={index * 0.09} y={26} className="h-full">
                <TiltCard maxTilt={6} className="about-highlight glass-panel">
                  <span className="about-highlight__glow" aria-hidden="true" />
                  <div className="about-highlight__head">
                    <span className="about-highlight__icon">
                      <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <span className="about-highlight__num">0{index + 1}</span>
                  </div>
                  <h3>{highlight.title}</h3>
                  <p>{highlight.description}</p>
                  {highlight.tags?.length ? (
                    <ul
                      className="about-highlight__tags"
                      aria-label={`${highlight.title} tools and topics`}
                    >
                      {highlight.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  ) : null}
                  <span className="about-highlight__line" aria-hidden="true" />
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}


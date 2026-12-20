import {
  ArrowUpRight,
  Award,
  BookOpen,
  CircleCheck,
  Clock,
  Code2,
  Plus,
  Rocket,
  Sparkles,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import { portfolio } from '../data/portfolio.js';
import { hasUrl } from '../utils/links.js';

const ICONS = {
  code: Code2,
  github: FaGithub,
  book: BookOpen,
  rocket: Rocket,
  award: Award,
};

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="section achievements-section"
      aria-labelledby="achievements-title"
    >
      <div className="site-container">
        <SectionHeading
          index="05"
          eyebrow="Achievements"
          id="achievements-title"
          title={
            <>
              Milestones, kept{' '}
              <span className="text-gradient">honest and verifiable.</span>
            </>
          }
          description="Only real, verified numbers appear here. Cards marked as awaiting data stay as open slots until genuine proof — coding profiles, certificates, or contributions — is added."
        />

        <div className="achievements-grid">
          {portfolio.achievements.map((item, index) => {
            const Icon = ICONS[item.icon] || Sparkles;
            const hasValue = Boolean(item.value?.trim());
            const hasLink = hasUrl(item.link);

            return (
              <Reveal
                key={item.id}
                className="achievement-wrap"
                delay={index * 0.07}
                y={26}
                amount={0.15}
              >
                <article
                  className={`achievement-card glass-panel ${hasValue ? '' : 'achievement-card--pending'}`}
                >
                  <div className="achievement-card__top">
                    <span className="achievement-card__icon">
                      <Icon size={item.icon === 'github' ? 19 : 20} aria-hidden="true" />
                    </span>
                    <span className="achievement-card__index">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3>{item.title}</h3>
                  <p className="achievement-card__desc">{item.description}</p>

                  <div className="achievement-card__metric">
                    <strong className={hasValue ? '' : 'is-empty'}>
                      {hasValue ? item.value : '—'}
                    </strong>
                    <span>{item.valueLabel}</span>
                  </div>

                  <p className="achievement-card__note">{item.note}</p>

                  {hasLink ? (
                    <a
                      href={item.link.trim()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="achievement-card__link"
                      aria-label={`${item.linkLabel || item.title} (opens in a new tab)`}
                    >
                      {item.linkLabel || 'View profile'}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ) : hasValue ? (
                    <span className="achievement-card__source">
                      <CircleCheck size={13} aria-hidden="true" />
                      Current count
                    </span>
                  ) : (
                    <span className="achievement-card__pending">
                      <Clock size={13} aria-hidden="true" />
                      Awaiting verified data
                    </span>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="achievements-future glass-panel" y={26}>
          <div className="achievements-future__head">
            <span className="eyebrow">
              <Sparkles size={13} aria-hidden="true" />
              Growing archive
            </span>
            <h3>Future additions</h3>
            <p>
              Clearly labelled slots for milestones that are not available yet. Each one will be
              filled with real, verifiable details — never invented examples.
            </p>
          </div>

          <ul className="achievements-future__grid">
            {portfolio.futureAdditions.map((slot) => (
              <li key={slot.title} className="future-slot">
                <div className="future-slot__top">
                  <span className="future-slot__icon" aria-hidden="true">
                    <Plus size={15} strokeWidth={2.2} />
                  </span>
                  <span className="future-slot__tag">Open slot</span>
                </div>
                <h4>{slot.title}</h4>
                <p>{slot.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

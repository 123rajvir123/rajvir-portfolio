import { ArrowUpRight, Code2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import Certifications from './Certifications.jsx';
import { portfolio } from '../data/portfolio.js';
import { useToast } from '../context/ToastContext.jsx';
import { hasUrl, notifyNotConfigured } from '../utils/links.js';

function ProfileAchievementCard({
  index,
  icon: Icon,
  iconSize = 20,
  item,
  link,
  linkLabel,
  linkIcon: LinkIcon,
  toastLabel,
  delay = 0,
}) {
  const { addToast } = useToast();
  const configured = hasUrl(link);

  return (
    <Reveal className="achievement-wrap" delay={delay} y={26} amount={0.15}>
      <article className="achievement-card glass-panel">
        <div className="achievement-card__top">
          <span className="achievement-card__icon">
            <Icon size={iconSize} aria-hidden="true" />
          </span>
          <span className="achievement-card__index">
            {String(index).padStart(2, '0')} / 03
          </span>
        </div>

        <span className="achievement-card__kicker">{item.kicker}</span>
        <h3>{item.title}</h3>
        <p className="achievement-card__desc">{item.description}</p>

        {item.tags?.length ? (
          <ul className="achievement-tags" aria-label={`${item.title} focus areas`}>
            {item.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        ) : null}

        <div className="achievement-card__actions">
          {configured ? (
            <a
              href={link.trim()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--sm achievement-card__cta"
              aria-label={`${linkLabel} (opens in a new tab)`}
            >
              <LinkIcon size={15} aria-hidden="true" />
              {linkLabel}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              className="btn btn--secondary btn--pending btn--sm achievement-card__cta"
              onClick={() => notifyNotConfigured(addToast, toastLabel)}
              title="Add this profile URL in src/data/portfolio.js"
            >
              <LinkIcon size={15} aria-hidden="true" />
              {linkLabel}
              <span className="btn__pending-tag">Link pending</span>
              <span className="sr-only">
                {' '}
                — not configured yet. Activate to learn where to add the link.
              </span>
            </button>
          )}
        </div>
      </article>
    </Reveal>
  );
}

export default function Achievements() {
  const { leetcode, github } = portfolio.achievements;
  const { contactDetails } = portfolio;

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
          description="Three clear categories — coding practice, open-source contributions, and verified certifications. Only real profiles and genuine credentials are shown; nothing is invented."
        />

        <div className="achievements-grid">
          <ProfileAchievementCard
            index={1}
            icon={Code2}
            item={leetcode}
            link={contactDetails.leetcode}
            linkLabel={leetcode.linkLabel}
            linkIcon={Code2}
            toastLabel="LeetCode profile"
          />

          <ProfileAchievementCard
            index={2}
            icon={FaGithub}
            iconSize={19}
            item={github}
            link={contactDetails.github}
            linkLabel={github.linkLabel}
            linkIcon={FaGithub}
            toastLabel="GitHub profile"
            delay={0.07}
          />
        </div>

        <Reveal className="certifications-wrap" delay={0.12} y={26} amount={0.1}>
          <Certifications />
        </Reveal>
      </div>
    </section>
  );
}


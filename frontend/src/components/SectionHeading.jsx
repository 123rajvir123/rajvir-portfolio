import Reveal from './Reveal.jsx';

/** Consistent numbered section header with scroll-triggered reveals. */
export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
  id,
  className = '',
}) {
  return (
    <div
      className={`section-heading ${align === 'center' ? 'section-heading--center' : ''} ${className}`}
    >
      {eyebrow ? (
        <Reveal>
          <span className="eyebrow">
            {index ? <span className="eyebrow__index">{index}</span> : null}
            {index ? (
              <span aria-hidden="true" className="opacity-40">
                /
              </span>
            ) : null}
            {eyebrow}
          </span>
        </Reveal>
      ) : null}
      <Reveal delay={0.08}>
        <h2 id={id} className="section-title">
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.16}>
          <p className="section-lead">{description}</p>
        </Reveal>
      ) : null}
    </div>
  );
}

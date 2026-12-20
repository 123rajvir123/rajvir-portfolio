import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import {
  Briefcase,
  Building2,
  CalendarDays,
  GraduationCap,
  MapPin,
  Sparkles,
  Wrench,
} from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import { portfolio } from '../data/portfolio.js';

const ITEMS = [
  ...portfolio.education.map((entry) => ({ ...entry, kind: 'education' })),
  ...portfolio.training.map((entry) => ({ ...entry, kind: 'training' })),
];

export default function Education() {
  const timelineRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.82', 'end 0.62'],
  });
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section id="journey" className="section journey-section" aria-labelledby="journey-title">
      <div className="site-container">
        <SectionHeading
          index="04"
          eyebrow="Education & Training"
          id="journey-title"
          title={
            <>
              The journey so far —{' '}
              <span className="text-gradient">learning by building.</span>
            </>
          }
          description="A Computer Science Engineering foundation, strengthened by hands-on industrial training in full-stack development. Missing dates and institution details are marked as placeholders rather than guessed."
        />

        <div className="journey-layout">
          <div ref={timelineRef} className="journey-timeline">
            <span className="journey-timeline__line" aria-hidden="true" />
            <motion.span
              className="journey-timeline__progress"
              style={{ scaleY: reduceMotion ? 1 : progressScale }}
              aria-hidden="true"
            />

            {ITEMS.map((item) => {
              const isTraining = item.kind === 'training';
              const Icon = isTraining ? Briefcase : GraduationCap;
              const title = isTraining ? item.title : item.degree;
              const primaryOrg = isTraining ? item.organization : item.institution;
              const hasOrg = Boolean(primaryOrg?.trim());

              return (
                <Reveal
                  key={item.id}
                  className={`journey-item ${isTraining ? 'journey-item--training' : ''}`}
                  y={28}
                  amount={0.15}
                >
                  <span className="journey-item__marker" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.9} />
                  </span>

                  <article className="journey-item__card glass-panel">
                    <header className="journey-item__head">
                      <div>
                        <span className="eyebrow journey-item__eyebrow">
                          {isTraining ? item.type || 'Industrial Training' : 'Education'}
                        </span>
                        <h3>{title}</h3>
                        <p className="journey-item__org">
                          {hasOrg ? (
                            <span>
                              <Building2 size={14} aria-hidden="true" />
                              {primaryOrg}
                            </span>
                          ) : (
                            <span className="is-placeholder">Institution name to be added</span>
                          )}
                          {item.location?.trim() ? (
                            <span>
                              <MapPin size={14} aria-hidden="true" />
                              {item.location}
                            </span>
                          ) : null}
                          {isTraining ? (
                            <span>
                              <Wrench size={14} aria-hidden="true" />
                              Practical, project-based learning
                            </span>
                          ) : null}
                        </p>
                      </div>

                      <span
                        className={`journey-duration ${item.duration?.trim() ? '' : 'is-placeholder'}`}
                      >
                        <CalendarDays size={13} aria-hidden="true" />
                        {item.duration?.trim() || 'Duration to be added'}
                      </span>
                    </header>

                    <p className="journey-item__desc">{item.description}</p>

                    {item.coursework?.length ? (
                      <ul className="journey-coursework" aria-label="Core coursework">
                        <li className="journey-coursework__label">Coursework</li>
                        {item.coursework.map((course) => (
                          <li key={course}>{course}</li>
                        ))}
                      </ul>
                    ) : null}

                    {item.practicalWork ? (
                      <div className="journey-practical">
                        <span className="journey-practical__label">
                          <Sparkles size={12} aria-hidden="true" />
                          Practical work
                        </span>
                        <h4>{item.practicalWork.title}</h4>
                        <p>{item.practicalWork.description}</p>
                      </div>
                    ) : null}
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

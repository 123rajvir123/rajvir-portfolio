import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  BrainCircuit,
  ChartNoAxesCombined,
  Code2,
  Cpu,
  Layers,
  SlidersHorizontal,
  Wrench,
} from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import SkillIcon from './SkillIcon.jsx';
import { coreCS, skillCategories } from '../data/skills.js';
import { EASE_OUT } from '../utils/motion.js';

const CATEGORY_ICONS = {
  code: Code2,
  layers: Layers,
  chart: ChartNoAxesCombined,
  brain: BrainCircuit,
  wrench: Wrench,
  cpu: Cpu,
};

const CARD_COLUMNS = {
  languages: 5,
  fullstack: 7,
  'data-science': 4,
  'ai-vision': 4,
  tools: 4,
};

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('all');
  const reduceMotion = useReducedMotion();

  const totalSkills = useMemo(
    () => skillCategories.reduce((sum, category) => sum + category.skills.length, 0),
    [],
  );

  const filters = useMemo(
    () => [
      { id: 'all', label: 'All', count: skillCategories.length },
      ...skillCategories.map((category) => ({
        id: category.id,
        label: category.title,
        count: category.skills.length,
      })),
    ],
    [],
  );

  const visibleCategories =
    activeFilter === 'all'
      ? skillCategories
      : skillCategories.filter((category) => category.id === activeFilter);

  return (
    <section id="skills" className="section skills-section" aria-labelledby="skills-title">
      <div className="site-container">
        <SectionHeading
          index="02"
          eyebrow="Technical Skills"
          id="skills-title"
          title={
            <>
              A toolkit built for{' '}
              <span className="text-gradient">full-stack, data-driven thinking.</span>
            </>
          }
          description={`From full-stack web development to Python, data science, and computer vision — these are the ${totalSkills} technologies I work with. Grouped by discipline, with no arbitrary proficiency percentages.`}
        />

        <Reveal className="skill-filter-bar" y={18}>
          <span className="skill-filter-bar__label">
            <SlidersHorizontal size={13} aria-hidden="true" />
            Explore by category
          </span>
          <div className="skill-filters" role="group" aria-label="Filter skills by category">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  className={`skill-filter ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={isActive}
                >
                  {filter.label}
                  <span className="skill-filter__count">{filter.count}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="skills-grid">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleCategories.map((category) => {
              const CategoryIcon = CATEGORY_ICONS[category.icon] || Layers;
              const filtered = activeFilter !== 'all';
              const columns = filtered ? 12 : CARD_COLUMNS[category.id] || 12;
              const listClass = filtered
                ? 'skill-list--filtered'
                : `skill-list--${category.id}`;

              return (
                <motion.article
                  key={category.id}
                  layout={!reduceMotion}
                  className={`skill-card glass-panel skill-card--cols-${columns}`}
                  style={{ '--skill-accent': category.accent }}
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: reduceMotion ? 0.2 : 0.42, ease: EASE_OUT }}
                >
                  <span className="skill-card__beam" aria-hidden="true" />

                  <header className="skill-card__head">
                    <div className="skill-card__title-row">
                      <span className="skill-card__icon">
                        <CategoryIcon size={20} strokeWidth={1.9} aria-hidden="true" />
                      </span>
                      <div>
                        <h3>{category.title}</h3>
                        <p>{category.description}</p>
                      </div>
                    </div>
                    <span className="skill-card__count">
                      {category.skills.length} {category.skills.length === 1 ? 'skill' : 'skills'}
                    </span>
                  </header>

                  <ul className={`skill-list ${listClass}`}>
                    {category.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="skill-item"
                        style={{ '--skill-color': skill.color }}
                      >
                        <span className="skill-item__icon">
                          <SkillIcon name={skill.icon} color={skill.color} size={19} />
                        </span>
                        <span className="skill-item__text">
                          <span className="skill-item__name">{skill.name}</span>
                          <span className="skill-item__use">{skill.use}</span>
                        </span>
                        <ArrowUpRight
                          className="skill-item__arrow"
                          size={13}
                          aria-hidden="true"
                        />
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        <Reveal className="core-cs-wrap" y={28}>
          <div className="core-cs glass-panel">
            <span className="core-cs__watermark" aria-hidden="true">
              CS
            </span>

            <div className="core-cs__intro">
              <span className="eyebrow">CS Foundations</span>
              <h3 id="core-cs-title">{coreCS.title}</h3>
              <p>
                Beyond frameworks and tools, these core subjects shape how I approach logic,
                performance, and dependable system design.
              </p>
              <div className="core-cs__tags" aria-label="Core computer science subjects">
                {coreCS.skills.map((subject) => (
                  <span key={subject.shortName} className="core-cs__tag">
                    {subject.shortName}
                  </span>
                ))}
              </div>
            </div>

            <ul className="core-cs__grid" aria-labelledby="core-cs-title">
              {coreCS.skills.map((subject, index) => (
                <li
                  key={subject.name}
                  className="core-cs__item"
                  style={{ '--skill-accent': subject.color }}
                >
                  <div className="core-cs__item-top">
                    <span className="core-cs__icon">
                      <SkillIcon name={subject.icon} color={subject.color} size={20} />
                    </span>
                    <span className="core-cs__num">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h4>{subject.shortName}</h4>
                  <span className="core-cs__full">{subject.name}</span>
                  <p>{subject.use}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}


import { useCallback, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  FolderGit2,
  Info,
  LayoutGrid,
  TriangleAlert,
} from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import TiltCard from './TiltCard.jsx';
import ProjectVisual from './ProjectVisual.jsx';
import ProjectLinks from './ProjectLinks.jsx';
import ProjectIndexModal from './ProjectIndexModal.jsx';
import { allProjectsUrl, projects } from '../data/projects.js';
import { hasUrl } from '../utils/links.js';

export default function Projects() {
  const [indexOpen, setIndexOpen] = useState(false);
  const closeIndex = useCallback(() => setIndexOpen(false), []);

  const externalArchive = allProjectsUrl?.trim();

  return (
    <section id="projects" className="section projects-section" aria-labelledby="projects-title">
      <div className="site-container">
        <SectionHeading
          index="03"
          eyebrow="Featured Projects"
          id="projects-title"
          title={
            <>
              Selected builds &amp;{' '}
              <span className="text-gradient">works in progress.</span>
            </>
          }
          description="A closer look at four projects across full-stack development, data science, computer vision, and sustainable tech — with clear labels for what is complete, experimental, or still being planned."
        />

        <div className="projects-list">
          {projects.map((project, index) => {
            const inProgress = project.status === 'in-progress';
            const reversed = index % 2 === 1;

            return (
              <Reveal key={project.id} y={30} amount={0.12}>
                <TiltCard
                  maxTilt={2.2}
                  perspective={1600}
                  className="project-tilt"
                  data-project={project.id}
                >
                  <article
                    className={`project-card glass-panel ${reversed ? 'project-card--reversed' : ''}`}
                    aria-labelledby={`project-title-${project.id}`}
                  >
                    <div className="project-card__visual">
                      <ProjectVisual type={project.preview} />
                    </div>

                    <div className="project-card__content">
                      <div className="project-card__meta">
                        <span className="project-card__number">{project.number}</span>
                        <span className="project-card__category">{project.category}</span>
                        <span className={`project-status project-status--${project.status}`}>
                          {inProgress ? (
                            <Clock size={12} aria-hidden="true" />
                          ) : (
                            <Check size={12} aria-hidden="true" />
                          )}
                          {project.statusLabel}
                        </span>
                      </div>

                      <h3 id={`project-title-${project.id}`} className="project-card__title">
                        {project.title}
                      </h3>
                      <p className="project-card__desc">{project.description}</p>

                      <ul className="project-tech" aria-label={`${project.title} technology stack`}>
                        {project.technologies.map((tech) => (
                          <li key={tech} className="tech-badge">
                            {tech}
                          </li>
                        ))}
                      </ul>

                      <div className="project-features">
                        <h4 className="project-features__title">
                          {inProgress ? 'Planned features' : 'Key features'}
                        </h4>
                        <ul className="project-features__list">
                          {project.features.map((feature) => (
                            <li key={feature} className={inProgress ? 'is-planned' : ''}>
                              <span className="project-features__icon" aria-hidden="true">
                                {inProgress ? <Clock size={12} /> : <Check size={12} />}
                              </span>
                              <span className="project-features__text">{feature}</span>
                              {inProgress ? (
                                <span className="project-features__tag">Planned</span>
                              ) : null}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {project.plannedNote ? (
                        <p className="project-note project-note--wip">
                          <Info size={15} aria-hidden="true" />
                          <span>{project.plannedNote}</span>
                        </p>
                      ) : null}

                      {project.disclaimer ? (
                        <p className="project-note project-note--disclaimer">
                          <TriangleAlert size={15} aria-hidden="true" />
                          <span>{project.disclaimer}</span>
                        </p>
                      ) : null}

                      <ProjectLinks project={project} className="project-card__actions" />
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="projects-footer" y={20}>
          <div className="projects-footer__line" aria-hidden="true" />
          <p className="projects-footer__note">
            <FolderGit2 size={15} aria-hidden="true" />
            Every project card uses verified, configurable links — no invented repositories or
            demos.
          </p>
          {hasUrl(externalArchive) ? (
            <a
              href={externalArchive}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
            >
              <LayoutGrid size={16} aria-hidden="true" />
              View All Projects
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => setIndexOpen(true)}
              aria-haspopup="dialog"
            >
              <LayoutGrid size={16} aria-hidden="true" />
              View All Projects
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          )}
        </Reveal>
      </div>

      <ProjectIndexModal open={indexOpen} onClose={closeIndex} />
    </section>
  );
}

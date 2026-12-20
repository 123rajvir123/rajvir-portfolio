import { Check, Clock, FolderGit2, Info, X } from 'lucide-react';
import Modal from './Modal.jsx';
import ProjectLinks from './ProjectLinks.jsx';
import { projects } from '../data/projects.js';

/** Built-in project archive modal used when no external "all projects" URL is configured. */
export default function ProjectIndexModal({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} titleId="project-index-title" className="project-modal">
      <div className="project-modal__head">
        <div>
          <span className="eyebrow">Project Index</span>
          <h2 id="project-index-title">All featured projects</h2>
          <p>
            A complete overview of every build in this portfolio, with honest status labels and
            verified links only.
          </p>
        </div>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close project index"
          data-autofocus
        >
          <X size={19} aria-hidden="true" />
        </button>
      </div>

      <ul className="project-modal__list">
        {projects.map((project) => {
          const inProgress = project.status === 'in-progress';
          return (
            <li key={project.id} className="project-modal__item">
              <div className="project-modal__item-head">
                <span className="project-modal__num">{project.number}</span>
                <div className="project-modal__title-wrap">
                  <h3>{project.title}</h3>
                  <p>{project.category}</p>
                </div>
                <span className={`project-status project-status--${project.status}`}>
                  {inProgress ? (
                    <Clock size={12} aria-hidden="true" />
                  ) : (
                    <Check size={12} aria-hidden="true" />
                  )}
                  {project.statusLabel}
                </span>
              </div>

              <p className="project-modal__desc">{project.description}</p>

              <div className="project-modal__tech" aria-label="Technologies used">
                {project.technologies.map((tech) => (
                  <span key={tech} className="chip">
                    {tech}
                  </span>
                ))}
              </div>

              {inProgress ? (
                <p className="project-modal__wip">
                  <Info size={14} aria-hidden="true" />
                  Concept in progress — features are planned, not yet implemented.
                </p>
              ) : null}

              <ProjectLinks project={project} className="project-modal__links" />
            </li>
          );
        })}
      </ul>

      <div className="project-modal__foot">
        <span className="project-modal__foot-note">
          <FolderGit2 size={14} aria-hidden="true" />
          Buttons become real links as repositories and demos are added.
        </span>
        <button type="button" className="btn btn--secondary btn--sm" onClick={onClose}>
          Close
        </button>
      </div>
    </Modal>
  );
}

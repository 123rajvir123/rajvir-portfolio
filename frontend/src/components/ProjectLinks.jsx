import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { useToast } from '../context/ToastContext.jsx';
import { hasUrl } from '../utils/links.js';

/**
 * GitHub / Live Demo buttons for a project.
 * - With a verified URL: real external link (new tab, safe rel attributes).
 * - Without a URL: an honest "pending" button that explains where to add it.
 */
export function ProjectLink({ project, kind, className = '' }) {
  const { addToast } = useToast();
  const isGithub = kind === 'github';
  const url = isGithub ? project.githubUrl : project.liveUrl;
  const label = isGithub ? 'GitHub Repository' : 'Live Demo';
  const baseClass = isGithub ? 'btn--secondary' : 'btn--primary';

  if (hasUrl(url)) {
    return (
      <a
        href={url.trim()}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn ${baseClass} btn--sm ${className}`}
        aria-label={`${label} for ${project.title} (opens in a new tab)`}
      >
        {isGithub ? (
          <FaGithub size={15} aria-hidden="true" />
        ) : (
          <ExternalLink size={15} aria-hidden="true" />
        )}
        {label}
        <ExternalLink size={12} aria-hidden="true" className="opacity-70" />
      </a>
    );
  }

  const pendingLabel =
    project.status === 'in-progress'
      ? isGithub
        ? 'In progress'
        : 'Not deployed'
      : 'Link pending';
  const destination = isGithub ? 'GitHub repository' : 'Live demo';

  return (
    <button
      type="button"
      className={`btn btn--secondary btn--pending btn--sm ${className}`}
      onClick={() =>
        addToast(
          `${destination} link for ${project.shortTitle} isn't available yet. Add it in src/data/projects.js when it's ready.`,
          { type: 'info', duration: 5200 },
        )
      }
      title="Add this URL in src/data/projects.js"
    >
      {isGithub ? (
        <FaGithub size={15} aria-hidden="true" />
      ) : (
        <ExternalLink size={15} aria-hidden="true" />
      )}
      {label}{' '}
      <span className="btn__pending-tag">{pendingLabel}</span>
      <span className="sr-only">
        {' '}for {project.title} — not available yet. Activate to learn where to add the link.
      </span>
    </button>
  );
}

export default function ProjectLinks({ project, className = '' }) {
  return (
    <div className={`project-links flex flex-wrap items-center gap-2.5 ${className}`}>
      <ProjectLink project={project} kind="github" />
      <ProjectLink project={project} kind="live" />
    </div>
  );
}


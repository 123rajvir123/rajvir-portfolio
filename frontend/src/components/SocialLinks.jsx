import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { portfolio } from '../data/portfolio.js';
import { useToast } from '../context/ToastContext.jsx';
import { hasUrl, notifyNotConfigured } from '../utils/links.js';

const SOCIALS = [
  {
    key: 'github',
    label: 'GitHub',
    Icon: FaGithub,
    url: portfolio.contactDetails.github,
    iconSize: 18,
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    Icon: FaLinkedinIn,
    url: portfolio.contactDetails.linkedin,
    iconSize: 16,
  },
];

/**
 * GitHub + LinkedIn links. Unconfigured profiles remain accessible buttons
 * that explain where to add the URL, instead of navigating to a fake link.
 */
export default function SocialLinks({ className = '', size = 'md' }) {
  const { addToast } = useToast();
  const sizeClass = size === 'lg' ? 'social-btn--lg' : '';

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {SOCIALS.map(({ key, label, Icon, url, iconSize }) =>
        hasUrl(url) ? (
          <a
            key={key}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={`social-btn ${sizeClass}`}
            aria-label={`${label} profile (opens in a new tab)`}
            title={`${label} profile`}
          >
            <Icon size={iconSize} aria-hidden="true" />
          </a>
        ) : (
          <button
            key={key}
            type="button"
            className={`social-btn ${sizeClass}`}
            onClick={() => notifyNotConfigured(addToast, `${label} profile`)}
            aria-label={`${label} profile — link not configured yet`}
            title={`${label} link not configured yet`}
          >
            <Icon size={iconSize} aria-hidden="true" />
          </button>
        ),
      )}
    </div>
  );
}


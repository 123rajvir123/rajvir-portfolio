import { useId } from 'react';

/** Compact "RK" monogram tile used in the navbar, loader, and footer. */
export default function LogoMark({ className = '' }) {
  const uid = useId().replace(/:/g, '');
  const gradientId = `rk-gradient-${uid}`;
  const shineId = `rk-shine-${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      focusable="false"
      role="presentation"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: 'var(--accent)' }} />
          <stop offset="0.55" stopColor="#6D4AFF" />
          <stop offset="1" style={{ stopColor: 'var(--accent-2)' }} />
        </linearGradient>
        <linearGradient id={shineId} x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.36" />
          <stop offset="0.55" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="#0B1022" />
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${gradientId})`} />
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${shineId})`} />
      <path
        d="M16 41V23h8.6c4.4 0 7.4 2.5 7.4 6.5 0 2.7-1.4 4.8-3.8 5.8L33 41h-5.4l-4-5.1h-2.8V41H16Zm4.8-9.1h3.4c2 0 3.2-1 3.2-2.5s-1.2-2.4-3.2-2.4h-3.4v4.9Z"
        fill="#ffffff"
      />
      <path
        d="M36 41V23h4.9v6.9L47.2 23h5.8l-7 7.7L53 41h-6l-4.7-6.4-1.4 1.5V41H36Z"
        fill="#ffffff"
      />
      <circle cx="51" cy="13" r="3.2" fill="#FDE68A" />
    </svg>
  );
}

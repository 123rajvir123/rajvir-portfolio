const PARTICLES = [
  { x: '6%', y: '22%', size: 3, duration: 17, delay: -2, dx: '18px', dy: '-28px', opacity: 0.42, color: 'var(--accent)' },
  { x: '14%', y: '68%', size: 2, duration: 21, delay: -7, dx: '-14px', dy: '-22px', opacity: 0.32, color: 'var(--accent-2)' },
  { x: '23%', y: '34%', size: 4, duration: 19, delay: -4, dx: '22px', dy: '18px', opacity: 0.22, color: 'var(--highlight)' },
  { x: '31%', y: '82%', size: 2, duration: 23, delay: -11, dx: '16px', dy: '-26px', opacity: 0.34, color: 'var(--accent)' },
  { x: '42%', y: '14%', size: 3, duration: 18, delay: -9, dx: '-18px', dy: '20px', opacity: 0.3, color: 'var(--accent-2)' },
  { x: '54%', y: '58%', size: 2, duration: 24, delay: -3, dx: '20px', dy: '-18px', opacity: 0.26, color: 'var(--accent)' },
  { x: '63%', y: '26%', size: 3, duration: 20, delay: -13, dx: '-16px', dy: '-24px', opacity: 0.38, color: 'var(--highlight)' },
  { x: '71%', y: '74%', size: 2, duration: 22, delay: -6, dx: '14px', dy: '-22px', opacity: 0.3, color: 'var(--accent-2)' },
  { x: '82%', y: '18%', size: 4, duration: 19, delay: -10, dx: '-20px', dy: '22px', opacity: 0.25, color: 'var(--accent)' },
  { x: '89%', y: '52%', size: 2, duration: 25, delay: -5, dx: '12px', dy: '-20px', opacity: 0.36, color: 'var(--accent-2)' },
  { x: '94%', y: '84%', size: 3, duration: 21, delay: -15, dx: '-16px', dy: '-18px', opacity: 0.28, color: 'var(--highlight)' },
  { x: '9%', y: '48%', size: 2, duration: 26, delay: -8, dx: '18px', dy: '20px', opacity: 0.24, color: 'var(--accent-2)' },
  { x: '37%', y: '52%', size: 2, duration: 28, delay: -17, dx: '-12px', dy: '-18px', opacity: 0.22, color: 'var(--highlight)' },
  { x: '77%', y: '41%', size: 3, duration: 23, delay: -12, dx: '16px', dy: '22px', opacity: 0.24, color: 'var(--accent)' },
];

/** Fixed, GPU-friendly ambient backdrop: soft orbs, grid, and slow particles. */
export default function AmbientBackground() {
  return (
    <div className="ambient-bg" aria-hidden="true">
      <div className="ambient-grid" />
      <div className="ambient-orb ambient-orb--1" />
      <div className="ambient-orb ambient-orb--2" />
      <div className="ambient-orb ambient-orb--3" />
      {PARTICLES.map((particle, index) => (
        <span
          key={index}
          className="particle"
          style={{
            '--x': particle.x,
            '--y': particle.y,
            '--size': `${particle.size}px`,
            '--duration': `${particle.duration}s`,
            '--delay': `${particle.delay}s`,
            '--dx': particle.dx,
            '--dy': particle.dy,
            '--opacity': particle.opacity,
            '--particle-color': particle.color,
          }}
        />
      ))}
    </div>
  );
}

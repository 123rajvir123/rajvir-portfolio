const FALLBACK_LINES = [
  [
    { text: 'import', className: 'hf-syn-purple' },
    { text: ' { ' },
    { text: 'motion', className: 'hf-syn-blue' },
    { text: ' } ' },
    { text: 'from', className: 'hf-syn-purple' },
    { text: ' "framer-motion"', className: 'hf-syn-green' },
    { text: ';' },
  ],
  [
    { text: 'import', className: 'hf-syn-purple' },
    { text: ' { ' },
    { text: 'Sparkles', className: 'hf-syn-blue' },
    { text: ' } ' },
    { text: 'from', className: 'hf-syn-purple' },
    { text: ' "lucide-react"', className: 'hf-syn-green' },
    { text: ';' },
  ],
  [],
  [
    { text: 'const', className: 'hf-syn-purple' },
    { text: ' developer', className: 'hf-syn-blue' },
    { text: ' = {' },
  ],
  [
    { text: '  name', className: 'hf-syn-blue' },
    { text: ': ' },
    { text: '"Rajvir Kaur"', className: 'hf-syn-green' },
    { text: ',' },
  ],
  [
    { text: '  role', className: 'hf-syn-blue' },
    { text: ': ' },
    { text: '"MERN Stack Developer"', className: 'hf-syn-green' },
    { text: ',' },
  ],
  [
    { text: '  stack', className: 'hf-syn-blue' },
    { text: ': [' },
    { text: '"React"', className: 'hf-syn-green' },
    { text: ', ' },
    { text: '"Node"', className: 'hf-syn-green' },
    { text: ', ' },
    { text: '"MongoDB"', className: 'hf-syn-green' },
    { text: '],' },
  ],
  [
    { text: '  mindset', className: 'hf-syn-blue' },
    { text: ': ' },
    { text: '"always_learning"', className: 'hf-syn-green' },
    { text: ',' },
  ],
  [{ text: '};' }],
  [],
  [
    { text: 'export', className: 'hf-syn-purple' },
    { text: ' default', className: 'hf-syn-purple' },
    { text: ' function', className: 'hf-syn-purple' },
    { text: ' Portfolio', className: 'hf-syn-blue' },
    { text: '() {' },
  ],
  [
    { text: '  return', className: 'hf-syn-purple' },
    { text: ' <' },
    { text: 'Experience', className: 'hf-syn-blue' },
    { text: ' magic', className: 'hf-syn-blue' },
    { text: '={' },
    { text: 'developer', className: 'hf-syn-amber' },
    { text: '} />;' },
  ],
  [{ text: '}' }],
];

const TECH_CHIPS = [
  { label: 'React', className: 'hf-chip--react' },
  { label: 'Node.js', className: 'hf-chip--node' },
  { label: 'MongoDB', className: 'hf-chip--mongo' },
  { label: 'Python', className: 'hf-chip--python' },
  { label: 'JavaScript', className: 'hf-chip--js' },
];

/**
 * Crisp CSS/SVG hero illustration used on mobile, with reduced-motion or
 * data-saving preferences, and whenever WebGL is unavailable.
 */
export default function HeroFallback() {
  return (
    <div className="hero-fallback" aria-hidden="true">
      <span className="hf-orbit hf-orbit--1" />
      <span className="hf-orbit hf-orbit--2" />
      <span className="hf-orbit hf-orbit--3" />
      <span className="hf-glow" />

      {TECH_CHIPS.map((chip) => (
        <span key={chip.label} className={`hf-chip ${chip.className}`}>
          <i />
          {chip.label}
        </span>
      ))}

      <div className="hf-device">
        <div className="hf-screen">
          <div className="hf-display">
            <div className="hf-display__bar">
              <span className="hf-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="hf-display__file">hero.jsx</span>
            </div>
            <div className="hf-display__body">
              {FALLBACK_LINES.map((line, index) => (
                <div key={index} className="hf-line">
                  <span className="hf-line__no">{index + 1}</span>
                  <span>
                    {line.map((token, tokenIndex) => (
                      <span key={tokenIndex} className={token.className}>
                        {token.text}
                      </span>
                    ))}
                    {index === 10 ? <span className="hf-caret" /> : null}
                  </span>
                </div>
              ))}
            </div>
            <div className="hf-status">
              <span>
                <i />
                portfolio compiled successfully
              </span>
              <span>localhost:5173</span>
            </div>
          </div>
        </div>
        <div className="hf-base" />
      </div>
    </div>
  );
}

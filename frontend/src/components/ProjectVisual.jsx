import {
  ArrowUp,
  ChevronDown,
  Clock,
  CloudRain,
  CloudSun,
  Eye,
  MapPinned,
  Recycle,
  ScanFace,
  ScanSearch,
  Sparkles,
  TriangleAlert,
  Wrench,
} from 'lucide-react';

const PREVIEW_META = {
  chatbot: {
    url: 'ai-chatbot / assistant',
    tag: 'Illustrative preview',
  },
  stock: {
    url: 'stock-dashboard / forecast',
    tag: 'Illustrative preview',
  },
  sleep: {
    url: 'sleep-face-detection / vision',
    tag: 'Illustrative preview',
  },
  travst: {
    url: 'travst / circular-tech',
    tag: 'Illustrative preview',
  },
};

function ChatbotMockup() {
  return (
    <div className="pv-app pv-chat">
      <aside className="pv-chat__side">
        <div className="pv-chat__brand">
          <span className="pv-brand-mark">
            <Sparkles size="1.05em" aria-hidden="true" />
          </span>
          <span>AI Chatbot</span>
        </div>

        <div className="pv-side-item is-active">
          <span className="pv-side-pip" />
          New conversation
        </div>
        <div className="pv-side-item">
          <Clock size="1em" aria-hidden="true" />
          Chat history
        </div>
        <div className="pv-side-item">
          <CloudSun size="1em" aria-hidden="true" />
          Weather
        </div>

        <div className="pv-weather-card">
          <div className="pv-weather-card__head">
            <CloudSun size="1.25em" aria-hidden="true" />
            <span>Weather</span>
          </div>
          <div className="pv-weather-card__temp">
            24<sup>°C</sup>
          </div>
          <div className="pv-weather-card__meta">Chandigarh · Light rain</div>
          <div className="pv-weather-card__bars" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      </aside>

      <div className="pv-chat__main">
        <div className="pv-chat__head">
          <div className="pv-chat__identity">
            <span className="pv-ai-avatar">
              <Sparkles size="1em" aria-hidden="true" />
            </span>
            <div>
              <strong>AI Assistant</strong>
              <small>
                <i className="pv-online" />
                Online · Weather connected
              </small>
            </div>
          </div>
          <div className="pv-chat__tags">
            <span>Gemini</span>
            <span>OpenWeather</span>
          </div>
        </div>

        <div className="pv-chat__bubbles">
          <div className="pv-bubble pv-bubble--user">Will it rain in Chandigarh tomorrow?</div>
          <div className="pv-bubble pv-bubble--ai">
            <span className="pv-ai-avatar pv-ai-avatar--sm">
              <Sparkles size="0.95em" aria-hidden="true" />
            </span>
            <div>
              <p>
                Light showers are likely in the afternoon. Carry an umbrella — highs around 24°C.
              </p>
              <div className="pv-weather-inline">
                <CloudRain size="1.05em" aria-hidden="true" />
                <span>Chandigarh</span>
                <b>24° / 18°</b>
              </div>
            </div>
          </div>
          <div className="pv-typing" aria-hidden="true">
            <span className="pv-typing__dots">
              <i />
              <i />
              <i />
            </span>
            AI is thinking
          </div>
        </div>

        <div className="pv-chat__input">
          <span>Ask about anything...</span>
          <span className="pv-send">
            <ArrowUp size="1em" aria-hidden="true" />
          </span>
        </div>
      </div>
    </div>
  );
}

function StockMockup() {
  return (
    <div className="pv-app pv-stock">
      <div className="pv-stock__head">
        <div>
          <span className="pv-eyebrow">Market dashboard</span>
          <div className="pv-stock__ticker">
            AAPL <span>Apple Inc.</span>
          </div>
        </div>
        <div className="pv-stock__select">
          Select stock
          <ChevronDown size="1em" aria-hidden="true" />
        </div>
      </div>

      <div className="pv-stock__grid">
        <div className="pv-chart">
          <div className="pv-chart__legend">
            <span>
              <i className="pv-dot pv-dot--hist" />
              Historical
            </span>
            <span>
              <i className="pv-dot pv-dot--pred" />
              Model estimate
            </span>
            <em>Illustrative</em>
          </div>

          <svg
            className="pv-chart__svg"
            viewBox="0 0 420 180"
            role="presentation"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="pv-stock-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
              </linearGradient>
            </defs>

            {[30, 70, 110, 150].map((y) => (
              <line
                key={y}
                x1="0"
                x2="420"
                y1={y}
                y2={y}
                stroke="rgba(148, 163, 184, 0.14)"
                strokeWidth="1"
              />
            ))}
            {[84, 168, 252, 336].map((x) => (
              <line
                key={x}
                x1={x}
                x2={x}
                y1="14"
                y2="166"
                stroke="rgba(148, 163, 184, 0.08)"
                strokeWidth="1"
              />
            ))}

            <path
              d="M0,136 C26,128 44,142 66,126 C92,108 112,98 138,108 C164,118 182,88 208,94 C236,100 252,70 282,76 L282,176 L0,176 Z"
              fill="url(#pv-stock-area)"
            />
            <path
              d="M0,136 C26,128 44,142 66,126 C92,108 112,98 138,108 C164,118 182,88 208,94 C236,100 252,70 282,76"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.6"
              strokeLinecap="round"
            />

            <line
              x1="282"
              y1="14"
              x2="282"
              y2="168"
              stroke="rgba(203, 213, 225, 0.45)"
              strokeDasharray="3 5"
              strokeWidth="1.2"
            />
            <text
              x="289"
              y="23"
              fill="#94A3B8"
              fontSize="8.5"
              fontFamily="JetBrains Mono, Consolas, monospace"
              letterSpacing="1"
            >
              NOW
            </text>

            <path
              d="M282,76 C306,68 326,80 346,62 C368,46 388,48 412,34"
              fill="none"
              stroke="#F472B6"
              strokeWidth="2.6"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
            <circle cx="282" cy="76" r="4.6" fill="#0B1022" stroke="#38BDF8" strokeWidth="2.5" />
            <circle cx="412" cy="34" r="4.2" fill="#F472B6" />
            <circle cx="412" cy="34" r="8" fill="none" stroke="#F472B6" strokeOpacity="0.35" />
          </svg>

          <div className="pv-chart__axis" aria-hidden="true">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
          </div>
        </div>

        <div className="pv-stock__side">
          <div className="pv-mini-card">
            <span className="pv-mini-card__label">Approach</span>
            <strong>ML-based</strong>
            <small>Scikit-learn</small>
          </div>
          <div className="pv-mini-card">
            <span className="pv-mini-card__label">Input</span>
            <strong>Historical data</strong>
            <small>Stock price history</small>
          </div>
          <div className="pv-mini-card pv-mini-card--warn">
            <TriangleAlert size="1.15em" aria-hidden="true" />
            <span>
              Experimental
              <br />
              Not financial advice
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const TRAVST_MODULES = [
  { icon: ScanSearch, title: 'AI e-waste identification', detail: 'Scan & classify devices' },
  { icon: Wrench, title: 'Repair & reuse guidance', detail: 'Extend device life' },
  { icon: Recycle, title: 'Recycling & disposal', detail: 'Responsible disposal paths' },
  { icon: MapPinned, title: 'Recycling center discovery', detail: 'Find nearby centers' },
];

function TravstMockup() {
  return (
    <div className="pv-app pv-travst">
      <div className="pv-travst__head">
        <div>
          <span className="pv-eyebrow">Circular tech platform</span>
          <div className="pv-travst__logo">
            TRAVST <span>Smart E-Waste</span>
          </div>
        </div>
        <span className="pv-concept-tag">
          <Clock size="1em" aria-hidden="true" />
          Concept preview
        </span>
      </div>

      <div className="pv-travst__grid">
        <div className="pv-loop" aria-hidden="true">
          <span className="pv-loop__ring pv-loop__ring--outer" />
          <span className="pv-loop__ring pv-loop__ring--mid" />
          <span className="pv-loop__ring pv-loop__ring--inner" />
          <div className="pv-loop__core">
            <Recycle size="2.2em" />
            <strong>Smart E-Waste</strong>
            <small>Planned loop</small>
          </div>
          <span className="pv-loop__node pv-loop__node--1">
            <ScanSearch size="1.05em" />
          </span>
          <span className="pv-loop__node pv-loop__node--2">
            <Wrench size="1.05em" />
          </span>
          <span className="pv-loop__node pv-loop__node--3">
            <Recycle size="1.05em" />
          </span>
          <span className="pv-loop__node pv-loop__node--4">
            <MapPinned size="1.05em" />
          </span>
        </div>

        <ul className="pv-modules">
          {TRAVST_MODULES.map(({ icon: Icon, title, detail }) => (
            <li key={title} className="pv-modules__item">
              <span className="pv-modules__icon">
                <Icon size="1.1em" aria-hidden="true" />
              </span>
              <span className="pv-modules__text">
                <strong>{title}</strong>
                <small>{detail}</small>
              </span>
              <span className="pv-planned">Planned</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function SleepMockup() {
  return (
    <div className="pv-app pv-sleep">
      <div className="pv-sleep__head">
        <div>
          <span className="pv-eyebrow">Computer vision monitor</span>
          <div className="pv-sleep__title">
            Sleep / Face Detection <span>OpenCV</span>
          </div>
        </div>
        <span className="pv-concept-tag pv-sleep__live">
          <i className="pv-live-dot" aria-hidden="true" />
          Monitoring
        </span>
      </div>

      <div className="pv-sleep__grid">
        <div className="pv-sleep__cam">
          <svg
            className="pv-sleep__svg"
            viewBox="0 0 260 150"
            role="presentation"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="pv-face-glow" cx="50%" cy="48%" r="55%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect x="0" y="0" width="260" height="150" fill="url(#pv-face-glow)" />

            <g stroke="rgba(148, 163, 184, 0.16)" strokeWidth="0.8">
              <line x1="0" y1="50" x2="260" y2="50" />
              <line x1="0" y1="100" x2="260" y2="100" />
              <line x1="65" y1="0" x2="65" y2="150" />
              <line x1="130" y1="0" x2="130" y2="150" />
              <line x1="195" y1="0" x2="195" y2="150" />
            </g>

            <g
              fill="none"
              stroke="#7DD3FC"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M92 48 V36 H104" />
              <path d="M156 36 H168 V48" />
              <path d="M168 112 V124 H156" />
              <path d="M104 124 H92 V112" />
            </g>

            <ellipse
              cx="130"
              cy="78"
              rx="35"
              ry="45"
              fill="rgba(56, 189, 248, 0.06)"
              stroke="rgba(125, 211, 252, 0.65)"
              strokeWidth="1.5"
            />

            <g fill="none" stroke="#93C5FD" strokeWidth="1.8" strokeLinecap="round">
              <path d="M111 65 Q118 61 125 64" />
              <path d="M135 64 Q142 61 149 65" />
            </g>

            <g>
              <ellipse
                cx="118"
                cy="75"
                rx="7.4"
                ry="4.2"
                fill="#0B1022"
                stroke="#F9A8D4"
                strokeWidth="1.6"
              />
              <ellipse
                cx="142"
                cy="75"
                rx="7.4"
                ry="4.2"
                fill="#0B1022"
                stroke="#F9A8D4"
                strokeWidth="1.6"
              />
              <circle cx="118" cy="75" r="1.9" fill="#F9A8D4" />
              <circle cx="142" cy="75" r="1.9" fill="#F9A8D4" />
              <path
                d="M105 68 L105 82 M155 68 L155 82"
                stroke="rgba(249, 168, 212, 0.5)"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </g>

            <path
              d="M130 80 Q127 89 131 91"
              fill="none"
              stroke="rgba(147, 197, 253, 0.75)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M120 101 Q130 106 140 101"
              fill="none"
              stroke="#93C5FD"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>

          <span className="pv-sleep__scan" aria-hidden="true" />

          <div className="pv-sleep__cam-chip">
            <ScanFace size="1em" aria-hidden="true" />
            Face region
          </div>
          <div className="pv-sleep__cam-foot" aria-hidden="true">
            <span>
              <i />
              Camera preview
            </span>
            <span>Illustrative</span>
          </div>
        </div>

        <div className="pv-sleep__side">
          <div className="pv-sleep__metric">
            <span className="pv-sleep__metric-label">Eye state</span>
            <strong>
              <Eye size="1em" aria-hidden="true" />
              Open
            </strong>
            <small>Eye region tracked</small>
          </div>

          <div className="pv-sleep__metric">
            <span className="pv-sleep__metric-label">Face detection</span>
            <strong className="is-accent">
              <ScanFace size="1em" aria-hidden="true" />
              Detected
            </strong>
            <small>Facial landmarks mapped</small>
          </div>

          <div className="pv-sleep__signal" aria-hidden="true">
            <span className="pv-sleep__signal-label">Monitoring</span>
            <div className="pv-sleep__bars">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const MOCKUPS = {
  chatbot: ChatbotMockup,
  stock: StockMockup,
  sleep: SleepMockup,
  travst: TravstMockup,
};

/**
 * Hand-built UI illustration for each project (no stock screenshots or fake
 * metrics). Purely decorative — every project detail is available as text in
 * the surrounding card. Uses a container-query-driven design unit (`--u`) so
 * the mockups scale cleanly from 375px phones to wide desktops.
 */
export default function ProjectVisual({ type }) {
  const meta = PREVIEW_META[type] || PREVIEW_META.chatbot;
  const Mockup = MOCKUPS[type] || ChatbotMockup;

  return (
    <div className={`project-visual project-visual--${type}`} aria-hidden="true">
      <div className="pv-window project-visual__inner">
        <div className="pv-topbar">
          <span className="pv-topbar__dots">
            <i />
            <i />
            <i />
          </span>
          <span className="pv-topbar__url">{meta.url}</span>
          <span className="pv-topbar__tag">{meta.tag}</span>
        </div>
        <Mockup />
      </div>
    </div>
  );
}


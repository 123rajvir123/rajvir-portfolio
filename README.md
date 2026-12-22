# Rajvir Kaur — Portfolio

A premium, futuristic portfolio for **Rajvir Kaur** — Software Developer | MERN Stack & Python.  
Built as a full MERN application: a React 19 + Vite frontend with a lazy Three.js hero scene, and an Express 5 + MongoDB contact API that really stores messages.

> **Honesty first:** personal details that were not supplied (real email, mobile number, LinkedIn URL, LeetCode profile URL, project repository/demo URLs, education institution/dates, certificates, final resume) are deliberately left as **clearly labelled placeholders**. Nothing is invented, and the UI never pretends a missing link works.

---

## Highlights

### Frontend (`frontend/`)
- **Design system "Prism Studio"** — dark/light palettes, Outfit / Manrope / JetBrains Mono typography, glass panels, gradients, ambient glow, and a subtle custom cursor.
- **Lazy 3D hero** — React Three Fiber / Three.js scene loaded as its own chunk, with mouse parallax. Includes a React error boundary, an intentional static illustration fallback for mobile/reduced-motion/no-WebGL, and a WebGL capability check.
- **Themes** — persisted in `localStorage` under `rajvir-portfolio-theme`, applied before first paint (no flash), with an inline-blocking-free theme toggle and `ThemeContext`.
- **Sticky navigation** — active-section pill driven by a scroll-spy hook, scroll-progress bar, accessible mobile menu with focus trap, `Escape` to close, scroll lock, and focus restoration.
- **Sections**
  1. Hero — availability badge, "Hi, I'm Rajvir Kaur.", rotating roles (Software Developer / MERN Stack Developer / Python & Data Science), the Software Developer introduction, CTAs, GitHub + LinkedIn social buttons, scroll indicator.
  2. About — narrative, 3 tilt highlight cards (**Full Stack Development**, **Data Science** with Python / NumPy / Pandas / Matplotlib / Scikit-learn / Data Analysis / Data Visualization tags, **Problem Solving**), mindset pills.
  3. Skills — filterable category dashboard with five categories (**Programming Languages**, **Full Stack Development**, **Python & Data Science**, **AI & Computer Vision**, **Development Tools**) plus a dedicated **Core CS** panel with no fake percentages.
  4. Projects — 4 featured project cards (AI Chatbot with Weather Integration, Stock Prediction Dashboard, Sleep / Face Detection, TRAVST – E-Waste Management Platform) with custom SVG/CSS visuals, honest status labels, feature lists, technology tags, `GitHub Repository` + `Live Demo` buttons, and safe external links.
  5. Journey — education & industrial training timeline.
  6. Achievements — three categories: **LeetCode & DSA** profile card, **GitHub Contributions** card, and a reusable **Certifications** showcase (`Certifications.jsx` + `src/data/certificates.js`) with image preview, click-to-enlarge modal, PDF viewing, and an honest empty state until real certificates are added.
  7. Contact — working form + Email / Mobile / LinkedIn / GitHub / Location channels + availability card.
  8. Footer — brand, navigation, email, social icons, dynamic year, back-to-top.
- **Project archive** — "View All Projects" links to <https://github.com/123rajvir123?tab=repositories> in a new tab (`rel="noopener noreferrer"`), and the built-in project-index modal remains as a fallback if `allProjectsUrl` is ever cleared.
- **Centralized links** — all contact/social/LeetCode values live in `portfolio.contactDetails`; `src/utils/links.js` validates URLs, email and phone, builds `mailto:` / `tel:` hrefs, and rejects bracket placeholders.
- **Loading & error states** — branded boot loader (instant dismissal under reduced motion), skeleton/spinner progress on submit, inline field errors, error banner, and toasts.
- **Motion & ambient extras** — Framer Motion reveals, scroll progress, canvas ambient particles, reduced-motion support throughout.
- **SEO & metadata** — descriptive title/meta for Software Developer | MERN Stack & Python, Open Graph + Twitter cards with generated `og-image.png` (1200×630), `robots.txt`, web manifest, SVG favicon, JSON-LD `Person` schema.
- **Accessibility** — semantic landmarks, skip link, visible focus styles, labelled controls, `aria-current`, `aria-pressed`, error announcements, keyboard-operable menu/modal, AA contrast, zero axe-core violations in the tested states.

### Backend (`backend/`)
- **Express 5 API** with `helmet`, `compression`, configurable CORS, JSON/urlencoded parsing limited to 12 kB.
- **`POST /api/contact`** — validation + sanitization, MongoDB persistence via Mongoose, rate limiting, centralized JSON errors, and optional Nodemailer notification.
- **Never a false success** — a message is persisted to MongoDB *before* success is returned; if storage fails, the response is a server error. Frontend only shows success on `{ success: true }`.
- **Optional single-service production mode** — Express can serve `frontend/dist` with a strict CSP for one-port deployment, while still supporting split frontend/API hosting.

---

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, Vite 8, Tailwind CSS 4, Framer Motion, Three.js, `@react-three/fiber`, `@react-three/drei`, lucide-react, react-icons |
| Backend | Node.js 22+, Express 5, Mongoose 9, express-validator, helmet, cors, compression, express-rate-limit, nodemailer, dotenv |
| Database | MongoDB (local or Atlas) |
| Tests | Node's built-in test runner, Supertest, `mongodb-memory-server` |
| Tooling | npm workspaces, concurrently |

---

## Project structure

```
.
├── package.json                  # Root workspace scripts
├── package-lock.json
├── .gitignore
├── README.md
├── backend/
│   ├── app.js                    # Express app, security, static serving
│   ├── server.js                 # DB connection + HTTP server + graceful shutdown
│   ├── .env.example              # Backend env template
│   ├── config/
│   │   ├── cors.js               # Allowed origins
│   │   ├── db.js                 # Mongoose connection
│   │   └── mailer.js             # Optional SMTP transporter
│   ├── controllers/
│   │   └── contactController.js  # Persist → optional email → 201
│   ├── middleware/
│   │   ├── errorHandler.js       # Safe JSON errors
│   │   ├── notFound.js           # JSON 404
│   │   └── validateContact.js    # Rules + 422 handler
│   ├── models/Contact.js         # Contact schema
│   ├── routes/
│   │   ├── contactRoutes.js      # POST /api/contact (+ rate limit)
│   │   └── healthRoutes.js       # GET /api/health
│   ├── utils/sanitize.js         # HTML stripping / escaping
│   └── tests/contact.test.js     # 9 API tests
└── frontend/
    ├── index.html                # SEO/OG/JSON-LD + pre-paint theme script
    ├── vite.config.js            # Dev/preview proxy (/api → backend)
    ├── .env.example              # Frontend env template
    ├── public/
    │   ├── favicon.svg
    │   ├── og-image.png          # Generated 1200×630 social preview
    │   ├── robots.txt
    │   ├── site.webmanifest
    │   └── resume/
    │       └── Rajvir-Kaur-Resume-Placeholder.pdf
    │   # Add certificate images/PDFs under public/certificates/ when available
    └── src/
        ├── main.jsx / App.jsx
        ├── components/           # Navbar, Hero, HeroVisual, HeroFallback, About,
        │                         # Skills, SkillIcon, Projects, ProjectLinks,
        │                         # ProjectIndexModal, ProjectVisual, Modal, Education,
        │                         # Achievements, Certifications, Contact, Footer,
        │                         # Loader, ToastViewport, Reveal, TiltCard, …
        ├── three/HeroScene.jsx   # Lazy Three.js scene
        ├── context/              # ThemeContext, ToastContext
        ├── data/                 # portfolio.js, projects.js, skills.js, certificates.js
        ├── hooks/                # useActiveSection, useMediaQuery, useLockBodyScroll, …
        ├── services/api.js       # Contact fetch wrapper + ApiError
        ├── utils/                # validators, links, motion
        └── styles/               # tokens.css, base.css, section CSS, overlays.css
```

---

## Prerequisites

- **Node.js ≥ 22.12** and **npm ≥ 10** (verified with Node 22.17.0 / npm 11.4.2).
- **MongoDB** to actually run the backend:
  - a local MongoDB server (`mongodb://127.0.0.1:27017/rajvir_portfolio`), **or**
  - a free MongoDB Atlas cluster connection string.
- No local MongoDB is needed for the automated backend tests — they start an in-memory MongoDB via `mongodb-memory-server` (the first run may download the binary; this was already verified to work in this environment).

---

## Quick start (development)

Run these from the repository root:

```bash
# 1. Install all workspace dependencies
npm install

# 2. Create the backend environment file (PowerShell)
Copy-Item backend/.env.example backend/.env
# macOS / Linux: cp backend/.env.example backend/.env

# 3. Edit backend/.env and set MONGODB_URI
#    Local:  mongodb://127.0.0.1:27017/rajvir_portfolio
#    Atlas:  mongodb+srv://<username>:<password>@<cluster>.mongodb.net/rajvir_portfolio?retryWrites=true&w=majority

# 4. Start frontend + backend together
npm run dev
```

- Frontend: <http://localhost:5173>
- API: <http://localhost:5000>
- Vite proxies `/api` requests to `http://localhost:5000` by default, so no frontend env file is required for local development.

Prefer separate terminals?

```bash
npm run dev:backend    # Express API with --watch
npm run dev:frontend   # Vite dev server
```

If your frontend needs to call a different API origin during development, copy `frontend/.env.example` to `frontend/.env` and set `VITE_API_URL` and/or `VITE_API_PROXY_TARGET`.

---

## Environment variables

### Backend — `backend/.env`

Start from `backend/.env.example`. Never commit real credentials.

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `MONGODB_URI` | **Yes** (for a real database) | `mongodb://127.0.0.1:27017/rajvir_portfolio` | MongoDB/Atlas connection string. Startup exits with a clear message if the database cannot be reached. |
| `NODE_ENV` | Recommended | `development` | Use `production` when deploying. Enables static frontend serving when `frontend/dist` exists. |
| `PORT` | No | `5000` | API/production server port. |
| `CLIENT_URL` | Production | `http://localhost:5173`, `http://127.0.0.1:5173`, `http://localhost:4173`, `http://127.0.0.1:4173` | Comma-separated allowed frontend origins (no trailing slash) for CORS. Set this to your deployed frontend origin. |
| `SERVE_FRONTEND` | No | auto | Set `true` to force Express to serve `frontend/dist`. Automatically enabled when `NODE_ENV=production` and `frontend/dist/index.html` exists. |
| `CSP_CONNECT_SRC` | No | — | Comma-separated extra origins allowed in the production CSP `connect-src` when the production frontend calls a separate API origin. |
| `CONTACT_RATE_LIMIT` | No | `8` | Max contact submissions per window per IP. |
| `CONTACT_RATE_WINDOW_MS` | No | `900000` | Rate-limit window in milliseconds (15 minutes). |
| `MONGO_TIMEOUT_MS` | No | `8000` | MongoDB server selection timeout. |
| `SMTP_HOST` | Optional | — | SMTP host for email notifications (e.g. Gmail App Password, Brevo, Resend SMTP). |
| `SMTP_PORT` | Optional | `587` | SMTP port. |
| `SMTP_SECURE` | Optional | `false` | `true` forces TLS; port `465` also enables secure mode. |
| `SMTP_USER` | Optional | — | SMTP username. |
| `SMTP_PASS` | Optional | — | SMTP password / app password. |
| `MAIL_FROM` | Optional | `SMTP_USER` | Sender address. |
| `CONTACT_TO_EMAIL` | Optional | `SMTP_USER` | Recipient of contact notifications. |

**Email notifications** require `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, and a recipient (`CONTACT_TO_EMAIL` or `SMTP_USER`). If any are missing, messages are still stored in MongoDB and the API returns `emailNotification: "skipped"`. If sending fails, the stored message is still confirmed and `emailNotification: "failed"` is returned (the error is logged, not leaked).

### Frontend — `frontend/.env` (optional)

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_API_URL` | empty → uses `/api` | Full base URL of the API **including `/api`** (no trailing slash), e.g. `https://your-api.onrender.com/api`, for split hosting. Leave empty for local proxy or same-origin production. |
| `VITE_API_PROXY_TARGET` | `http://localhost:5000` | Target for Vite's dev/preview `/api` proxy. Local only. |

---

## Available scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Run backend (`--watch`) and frontend (Vite) concurrently. |
| `npm run dev:frontend` | Vite dev server on port `5173` (strict). |
| `npm run dev:backend` | Express API with Node `--watch` on port `5000`. |
| `npm run build` | Production build of the frontend into `frontend/dist`. |
| `npm start` | Start the backend with `node server.js`. |
| `npm test` / `npm run test:api` | Run the 9 backend API tests using an in-memory MongoDB. |
| `npm run preview` | Preview the built frontend on port `4173` (proxies `/api` to the backend). |

---

## Production build & deployment

### Option A — single service (Express serves the built SPA + API)

```bash
npm install
npm run build
# backend/.env: NODE_ENV=production, MONGODB_URI=..., CLIENT_URL=https://your-domain.example
npm start
```

With `NODE_ENV=production` and `frontend/dist` present, Express automatically serves the static build and SPA fallback from the same origin, enables the strict Helmet CSP, and exposes the API at `/api/*` on `PORT` (default `5000`). `SERVE_FRONTEND=true` forces the same behavior in other modes.

### Option B — separate frontend and API hosting

1. Build the frontend with `VITE_API_URL=https://your-api.example.com/api` set at build time; deploy `frontend/dist` to any static host.
2. Deploy `backend/` (Node 22+) with `NODE_ENV=production`, `MONGODB_URI`, and `CLIENT_URL=https://your-frontend.example.com`.
3. Ensure `CLIENT_URL` matches the exact frontend origin (CORS is allow-list based).
4. If the production frontend talks to a different API origin, add that origin to `CSP_CONNECT_SRC` when the frontend is served by Express (optional; only relevant when using Express's CSP).

### Deployment notes

- **MongoDB Atlas**: allow your host's IP in Atlas Network Access, create a database user with read/write access, and paste the SRV URI into `MONGODB_URI`.
- **SMTP**: optional. Use an app password or transactional provider; never commit credentials.
- **HTTPS**: terminate TLS at your host/reverse proxy. Express trusts one proxy hop for correct client IPs in rate limiting.
- **Domain metadata**: once a production domain is known, consider adding a canonical link and `og:url` to `frontend/index.html`, and update `robots.txt` if you want to reference a sitemap. The generated social image is at `frontend/public/og-image.png`.
- **Resume**: replace the placeholder PDF and URL before sharing publicly (see below).

---

## API reference

Base path: `/api`

### `GET /api`

Returns a small service index:

```json
{
  "success": true,
  "message": "Portfolio API",
  "endpoints": { "health": "GET /api/health", "contact": "POST /api/contact" }
}
```

### `GET /api/health`

```json
{
  "success": true,
  "message": "Rajvir Kaur portfolio API is running.",
  "data": {
    "status": "ok",
    "database": "connected",
    "uptime": 12,
    "timestamp": "2026-12-20T08:41:24.924Z"
  }
}
```

`database` reports the Mongoose ready state (`connected`, `connecting`, `disconnected`, `disconnecting`, or `unknown`).

### `POST /api/contact`

Accepts `application/json` (and `application/x-www-form-urlencoded`) with a body limit of **12 kB**:

| Field | Type | Rules |
| --- | --- | --- |
| `name` | string | required, 2–80 chars after trimming/HTML stripping |
| `email` | string | required, valid email, ≤ 254 chars, lowercased; stripped of line breaks/brackets |
| `subject` | string | required, 3–120 chars |
| `message` | string | required, 10–2000 chars |

All text fields are trimmed and sanitized (HTML tags/control characters stripped) before validation and storage.

**Success — `201 Created`** (only after MongoDB confirms the write):

```json
{
  "success": true,
  "message": "Thank you, Rajvir. Your message has been received — I'll get back to you soon.",
  "data": {
    "id": "6b2790f6dfabceabc69eb052",
    "receivedAt": "2026-12-20T08:14:44.057Z",
    "emailNotification": "skipped"
  }
}
```

`emailNotification` is `"skipped"` (SMTP not configured), `"sent"`, or `"failed"` (logged; the message is already stored).

**Error responses** always use JSON `{ "success": false, "message": "..." }`; validation errors include an `errors` array of `{ field, message }`:

| Status | When |
| --- | --- |
| `422` | Validation failed (missing/invalid/too short/too long fields). `errors` lists each field. |
| `400` | Malformed JSON payload, or other bad request. |
| `413` | Payload exceeds the 12 kB limit. |
| `415` | Unsupported request charset/encoding rejected by the body parser. |
| `429` | Rate limit exceeded (default 8 requests / 15 minutes / IP). |
| `404` | Unknown `/api/*` route (JSON, never HTML). |
| `500` | Database write or unexpected server failure. Stack traces and DB details are never sent to clients. |

Example request:

```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Ada Lovelace","email":"ada@example.com","subject":"Internship inquiry","message":"Hello Rajvir, I would love to discuss an opportunity with you."}'
```

**Frontend handling:** `frontend/src/services/api.js` treats only HTTP 2xx with `{ success: true }` as success, maps server field errors back to the form, applies status-specific fallbacks, and has a 15-second timeout. Network failures, aborts, timeouts, non-JSON responses, and unconfirmed 2xx responses all surface as errors — never as fake success.

---

## Configuration checklist & honest placeholders

Everything personal lives in four frontend data files. **Only verified information should replace a placeholder.**

### `frontend/src/data/portfolio.js`

All contact and profile links are centralized under `contactDetails`:

| Item | Current state | Action |
| --- | --- | --- |
| `contactDetails.email` | `'[MY_EMAIL]'` | Replace with the real email. Contact and footer show honest "to be added" buttons until then; once valid, both render `mailto:` links. |
| `contactDetails.phone` | `'[MY_MOBILE_NUMBER]'` | Replace with the real mobile number (e.g. `+91 98765 43210`). The Contact "Mobile" channel renders a `tel:` link once valid. |
| `contactDetails.github` | `'https://github.com/123rajvir123'` | Configured. Hero, Footer, Contact and Achievements link to it in a new tab. |
| `contactDetails.linkedin` | `'[MY_LINKEDIN_URL]'` | Replace with the real LinkedIn profile URL. Hero and Contact show a pending button until then. |
| `contactDetails.leetcode` | `'[MY_LEETCODE_URL]'` | Replace with the real LeetCode profile URL. The LeetCode/DSA achievement card shows a "Link pending" button until then. |
| `intro`, `heroRoles`, `role` | Software Developer positioning with the exact requested introduction | Update only if your positioning changes. |
| `about.highlights` | Full Stack Development, Data Science (seven requested tags), Problem Solving | Edit descriptions/tags here. |
| `achievements.leetcode` / `.github` / `.certifications` | Category copy for the three achievement groups | Edit headings/descriptions here. |
| `profileImage` | `''` | Optional path/URL for a real photo; a designed monogram avatar is shown otherwise. |
| `resume.url` / `resume.isPlaceholder` | `/resume/Rajvir-Kaur-Resume-Placeholder.pdf`, `true` | Replace the file in `frontend/public/resume/` with your real resume, update `url`, and set `isPlaceholder: false`. The current PDF is a **clearly marked one-page placeholder** containing only supplied information. |
| `education[].institution`, `.location`, `.duration` | empty | Add verified college/university details and dates. The timeline displays honest "to be added" labels. |
| `training[].duration` | empty | Add the verified training period. |
| `contact.responseNote` | "I'll get back to you as soon as I can." | Adjust if you want a different response-time note. |

### `frontend/src/data/skills.js`

| Category | Items (as requested) |
| --- | --- |
| Programming Languages | Python, JavaScript, C++ |
| Full Stack Development | MongoDB, Express.js, React.js, Node.js |
| Python & Data Science | NumPy, Pandas, Matplotlib, Scikit-learn |
| AI & Computer Vision | OpenCV, Computer Vision, Gemini API, API Integration |
| Development Tools | Git, GitHub, VS Code, Jupyter Notebook / JupyterLab |

Postman and duplicate/obsolete entries were removed. `coreCS` remains a separate Core Computer Science panel.

### `frontend/src/data/projects.js`

| Project | Current state | Action |
| --- | --- | --- |
| AI Chatbot with Weather Integration | Completed; `githubUrl`/`liveUrl` empty | Add the real repository URL and, only if deployed, the live URL. Empty URLs render `Link pending` buttons + toast. |
| Stock Prediction Dashboard | Completed; links empty; experimental/not-financial-advice disclaimer shown | Add real URLs. Keep the disclaimer visible. |
| Sleep / Face Detection | Completed; links empty | Add the real repository URL and live URL only when a deployment exists. |
| TRAVST – E-Waste Management Platform | `in-progress`; every feature is labelled planned; links empty | Add URLs only when public/deployed. Do not present planned features as shipped. |
| `allProjectsUrl` | `https://github.com/123rajvir123?tab=repositories` | "View All Projects" opens this GitHub repositories tab in a new tab. Clear it only if you want to fall back to the built-in project-index modal. |

### `frontend/src/data/certificates.js`

The `certificates` array starts empty on purpose — no fake certificates or organizations are shipped. Add one object per real certificate:

```js
{
  id: 'unique-id',
  title: 'Certificate Title',
  organization: 'Issuing Organization',
  issueDate: 'Month YYYY',                        // optional
  image: '/certificates/my-certificate.jpg',      // optional thumbnail (or image file)
  file: '/certificates/my-certificate.pdf',       // PDF opens in a new tab; image opens the enlarged preview
  credentialUrl: 'https://example.com/verify/...', // optional verification link
}
```

Place certificate images/PDFs in `frontend/public/certificates/`. Images render a thumbnail with a **View Certificate** button and click-to-enlarge modal (focus trap, `Escape`, focus restore). PDFs open in a new tab via **View Certificate**. Missing files fall back to a labelled "File pending" button instead of a fake link.

### Environment & deployment

- `backend/.env`: set `MONGODB_URI`; in production set `NODE_ENV=production`, `CLIENT_URL`, and optionally `SMTP_*`, `MAIL_FROM`, `CONTACT_TO_EMAIL`, `CSP_CONNECT_SRC`.
- `frontend/.env` (optional): set `VITE_API_URL` for split hosting; `VITE_API_PROXY_TARGET` only if your local backend is not on port 5000.
- Replace `frontend/public/og-image.png` if branding changes; keep it 1200×630.
- Update `index.html` metadata (canonical/`og:url`) after choosing a production domain.

### Explicitly not invented

No fake experience durations, institution names, dates, certificates, project URLs, LeetCode stats, contribution totals, email addresses, phone numbers, or LinkedIn URLs were added. Missing items are labelled as placeholders/pending buttons, and the only external profile links currently live are GitHub (`https://github.com/123rajvir123`) and the GitHub repositories archive.

---

## Verification performed

The following was executed against the final codebase on **2026-12-22**:

- **Build:** `npm run build` succeeds — 3,279 modules; production output: `index.html` 5.13 kB, CSS 138.69 kB, main JS 525.80 kB, lazy `HeroScene` chunk 942.08 kB (loaded only when 3D is eligible).
- **Backend tests:** `npm test` — **9/9 passed** with an in-memory MongoDB: health check, valid sanitized message storage, 422 field errors, missing fields rejected, max-length enforcement, malformed JSON 400, oversized payload 413, JSON 404 for unknown API routes, CORS allowed/omitted origins. Backend source, API routes, database configuration and environment variables were not modified.
- **Live API checks (previous round, unchanged backend):** `GET /api/health` returned `200` with `"database":"connected"`; `POST /api/contact` returned `201` with a stored id and `"emailNotification":"skipped"`; invalid payload returned `422` with field errors.
- **Production single-service check (previous round, unchanged backend):** after `npm run build`, Express with `NODE_ENV=production` served the SPA, static assets, resume PDF, manifest, SPA fallback, strict CSP, and same-origin `POST /api/contact` → `201` with **zero console/CSP errors** and **no failed requests**.
- **Enhanced functional browser QA (Playwright + local Chrome):** **88/88 checks passed**, including:
  - hero uses the exact requested Software Developer introduction and positions Software Developer first;
  - GitHub links open in a new tab with `rel="noopener noreferrer"` in Hero, Contact, Footer and Achievements; LinkedIn/email/mobile/LeetCode stay honest pending buttons while placeholders remain;
  - About highlights are Full Stack Development + Data Science (all seven requested tags) + Problem Solving, with icons;
  - Skills filters and cards match the five requested categories and item lists exactly; Postman is removed and Jupyter Notebook / JupyterLab is present; filtering and Core CS panel work;
  - four project cards render in the requested order with the exact technology tags, custom visuals (including a new Sleep / Face Detection mockup), honest planned labels for TRAVST, and the Stock Prediction disclaimer;
  - all 8 project GitHub/Live buttons remain honest pending buttons until real URLs are added; "View All Projects" is a real external link to `https://github.com/123rajvir123?tab=repositories`;
  - Achievements renders LeetCode & DSA (pending link), GitHub Contributions (real profile link) and the Certifications panel with its honest empty state; `certificates` starts empty;
  - Contact lists Email, Mobile, LinkedIn, GitHub, Location; link helpers accept real email/phone/URLs and reject bracket placeholders, generating `mailto:` / `tel:` links;
  - theme toggle works, light theme renders all new panels, zero unexpected console/page errors on desktop/mobile;
  - zero horizontal overflow and no clipped cards at 1440, 1024, 768 and 375 px;
  - reduced-motion mode uses the static fallback (showing `"Software Developer"`), dismisses the loader quickly, and throws no errors.
- **Certifications component behaviour check (with temporary QA-only entries, reverted afterwards):** image certificate renders thumbnail + metadata, click-to-enlarge preview modal opens with focus trap/Escape/focus restore and body scroll lock; PDF certificate renders a real new-tab `View Certificate` link; credential link opens safely in a new tab; light theme renders correctly. `certificates.js` was restored to its empty array.
- **Accessibility audit (axe-core):** **0 violations** on enhanced desktop dark, desktop light, Certifications panel in light theme, and mobile menu open states. The `.eyebrow` text token was switched to `--accent-2-text` to fix a light-theme contrast finding surfaced during the full-page scan.
- **Responsive visual QA:** screenshots reviewed at **1440, 1024, 768, and 375 px** across hero, about, skills, projects, achievements/certifications and contact; light/dark themes verified; `og-image.png` regenerated with the Software Developer | MERN Stack & Python positioning.
- **Placeholder resume:** one-page A4 PDF remains clearly marked "PLACEHOLDER RESUME" and is still downloadable.

> Note: the repository ships the backend test suite. The Playwright/axe scripts used for the visual and interaction QA above were run from a temporary tooling directory and are not part of the app dependencies or source tree.

---

## Accessibility & performance notes

- Semantic landmark structure: `header`/`nav`, `main`, sections with headings, `footer`; skip-to-content link.
- Focus-visible styling, keyboard support for theme toggle, filters, menu, modal, toasts, and back-to-top.
- Decorative visuals and icons are `aria-hidden`; animated counters/roles respect `prefers-reduced-motion`.
- Three.js is code-split and only fetched after WebGL support and motion preferences allow it; the fallback is rendered instantly otherwise.
- Production Helmet CSP permits only self-hosted assets, Google Fonts, inline theme bootstrap/JSON-LD scripts, and optional `CSP_CONNECT_SRC` origins.
- Backend strips HTML tags/control characters, validates all input, limits body size, rate-limits contact submissions, and never returns stack traces.

---

## Troubleshooting

| Symptom | Likely cause / fix |
| --- | --- |
| `[startup] Could not connect to MongoDB` | MongoDB is not running or `MONGODB_URI` is wrong. Start a local MongoDB service or use Atlas; confirm the database user/IP allow-list. |
| Contact form shows a network error in dev | Backend is not running on port 5000, or `VITE_API_PROXY_TARGET` points elsewhere. Start `npm run dev` or `npm run dev:backend`. |
| CORS error from a deployed frontend | Add the exact frontend origin to `CLIENT_URL` (comma-separated, no trailing slash). |
| `emailNotification` always `"skipped"` | SMTP is not fully configured. Set `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, and `CONTACT_TO_EMAIL`/`SMTP_USER`. |
| `429` on contact submit | Rate limit reached (default 8 per 15 min per IP). Wait, or adjust `CONTACT_RATE_LIMIT` / `CONTACT_RATE_WINDOW_MS` in `backend/.env`. |
| 3D scene does not appear | Expected on small screens, with `prefers-reduced-motion`, or when WebGL is unavailable/blocked — the static fallback is intentional. Check WebGL support/GPU flags if testing desktop. |
| `npm test` first run is slow | `mongodb-memory-server` may download its MongoDB binary on first use. |

---

## License / content

Personal portfolio project for **Rajvir Kaur**. All personal content belongs to its owner. Replace all placeholders with verified information before public launch.


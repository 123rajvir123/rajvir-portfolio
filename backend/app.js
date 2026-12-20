import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { corsOptions } from './config/cors.js';
import contactRoutes from './routes/contactRoutes.js';
import healthRoutes from './routes/healthRoutes.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const frontendDist = path.resolve(__dirname, '../frontend/dist');
const indexHtml = path.join(frontendDist, 'index.html');
const serveFrontend =
  process.env.SERVE_FRONTEND === 'true' ||
  (process.env.NODE_ENV === 'production' && fs.existsSync(indexHtml));

function buildContentSecurityPolicy() {
  const extraConnect = (process.env.CSP_CONNECT_SRC || '')
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);

  return {
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        defaultSrc: ["'self'"],
        // Inline theme bootstrap script + JSON-LD in index.html
        scriptSrc: ["'self'", "'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
        imgSrc: ["'self'", 'data:', 'blob:', 'https:'],
        connectSrc: ["'self'", ...extraConnect],
        workerSrc: ["'self'", 'blob:'],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
        frameAncestors: ["'none'"],
        upgradeInsecureRequests: null,
      },
    },
    crossOriginEmbedderPolicy: false,
    crossOriginOpenerPolicy: { policy: 'same-origin-allow-popups' },
  };
}

const app = express();

app.disable('x-powered-by');
// One proxy hop (Render, Railway, Nginx, etc.) — required for correct client IPs in rate limiting.
app.set('trust proxy', 1);

app.use(
  helmet(
    serveFrontend
      ? buildContentSecurityPolicy()
      : {
          contentSecurityPolicy: false,
          crossOriginEmbedderPolicy: false,
          crossOriginOpenerPolicy: { policy: 'same-origin-allow-popups' },
        },
  ),
);
app.use(compression());
app.use(cors(corsOptions));
app.use(express.json({ limit: '12kb' }));
app.use(express.urlencoded({ extended: false, limit: '12kb' }));

// Lightweight request logging outside tests.
if (process.env.NODE_ENV !== 'test') {
  app.use((req, res, next) => {
    const startedAt = Date.now();
    res.on('finish', () => {
      if (req.originalUrl.startsWith('/api')) {
        console.log(`[api] ${req.method} ${req.originalUrl} → ${res.statusCode} (${Date.now() - startedAt}ms)`);
      }
    });
    next();
  });
}

app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: 'Portfolio API',
    endpoints: {
      health: 'GET /api/health',
      contact: 'POST /api/contact',
    },
  });
});

app.use('/api/health', healthRoutes);
app.use('/api/contact', contactRoutes);

// Optionally serve the production frontend from the same Express server.
if (serveFrontend) {
  app.use(
    '/assets',
    express.static(path.join(frontendDist, 'assets'), {
      index: false,
      immutable: true,
      maxAge: '1y',
    }),
  );
  app.use(express.static(frontendDist, { index: false, maxAge: '1h' }));

  app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api')) {
      return res.sendFile(indexHtml);
    }
    return next();
  });
}

app.use(notFound);
app.use(errorHandler);

export default app;

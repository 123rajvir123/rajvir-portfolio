const LOCAL_ORIGINS = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
  'http://127.0.0.1:4173',
];

/** Comma-separated CLIENT_URL values, falling back to local Vite origins. */
export function getAllowedOrigins() {
  const configured = (process.env.CLIENT_URL || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  return configured.length > 0 ? configured : LOCAL_ORIGINS;
}

export const corsOptions = {
  origin(origin, callback) {
    // Requests without an Origin header (curl, Postman, same-origin navigations) are allowed.
    if (!origin) return callback(null, true);
    const allowed = getAllowedOrigins();
    // Returning false simply omits CORS headers; the browser blocks cross-origin reads.
    return callback(null, allowed.includes(origin));
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Accept'],
  maxAge: 600,
};

/** True when a usable http(s) URL has been configured (placeholders are rejected). */
export function hasUrl(value) {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!/^https?:\/\//i.test(trimmed)) return false;
  try {
    const parsed = new URL(trimmed);
    return Boolean(parsed.hostname);
  } catch {
    return false;
  }
}

export function hasEmail(value) {
  return typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

/** True when a real phone number has been configured (not a bracket placeholder). */
export function hasPhone(value) {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!/^\+?[\d\s().-]{7,20}$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

/** Build a safe tel: href from a configured phone number. */
export function telHref(value) {
  return `tel:${value.trim().replace(/[^\d+]/g, '')}`;
}

/** Accept either a root-relative public asset path or an http(s) URL. */
export function hasAssetUrl(value) {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (hasUrl(trimmed)) return true;
  return /^\/(?!\/)/.test(trimmed);
}

/** True when the asset URL points to a PDF file. */
export function isPdfUrl(value) {
  return typeof value === 'string' && /\.pdf(?:[?#].*)?$/i.test(value.trim());
}

/** Short, human-friendly display form of an external URL. */
export function displayUrl(value) {
  if (!hasUrl(value)) return '';
  return value
    .trim()
    .replace(/^https?:\/\/(www\.)?/i, '')
    .replace(/\/$/, '');
}

/**
 * Tell the visitor where a missing link can be configured instead of
 * navigating to an invented or broken URL.
 */
export function notifyNotConfigured(addToast, label, location = 'src/data/portfolio.js') {
  addToast(`${label} isn't configured yet. Add the real link in ${location}.`, {
    type: 'info',
    duration: 5200,
  });
}

export function scrollToTop(reducedMotion = false) {
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
}


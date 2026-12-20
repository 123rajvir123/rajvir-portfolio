/** True when a URL has been configured (not empty / whitespace). */
export function hasUrl(value) {
  return typeof value === 'string' && /^https?:\/\//i.test(value.trim());
}

export function hasEmail(value) {
  return typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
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

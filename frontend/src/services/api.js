/**
 * Thin fetch wrapper around the portfolio's contact API.
 * Resolves only when the server confirms `{ success: true }` — the UI must
 * never show a success state for failed or ambiguous responses.
 */

const rawBase = (import.meta.env.VITE_API_URL || '').trim();
export const API_BASE = (rawBase || '/api').replace(/\/+$/, '');

const DEFAULT_TIMEOUT = 15000;

const STATUS_FALLBACKS = {
  400: 'The message could not be processed. Please check the form and try again.',
  404: 'The contact service could not be found. Please try again later.',
  413: 'Your message is too large. Please shorten it and try again.',
  415: 'Unsupported message format. Please refresh the page and try again.',
  429: 'Too many messages were sent from this connection. Please wait a few minutes and try again.',
  500: 'The server ran into a problem while saving your message. Please try again shortly.',
  503: 'The contact service is temporarily unavailable. Please try again shortly.',
};

export class ApiError extends Error {
  constructor(message, { status = 0, errors = [], code = 'API_ERROR' } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
    this.code = code;
  }
}

function normalizeServerErrors(rawErrors) {
  if (!Array.isArray(rawErrors)) return [];
  return rawErrors
    .filter((entry) => entry && typeof entry.field === 'string' && typeof entry.message === 'string')
    .map(({ field, message }) => ({ field, message }));
}

export async function sendContactMessage(payload, { signal, timeoutMs = DEFAULT_TIMEOUT } = {}) {
  const controller = new AbortController();
  let timedOut = false;

  const timer = window.setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  const forwardAbort = () => controller.abort();
  if (signal) {
    if (signal.aborted) controller.abort();
    else signal.addEventListener('abort', forwardAbort, { once: true });
  }

  let response;
  try {
    response = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
  } catch (error) {
    if (timedOut) {
      throw new ApiError(
        'The request timed out before the server responded. Please check your connection and try again.',
        { code: 'TIMEOUT' },
      );
    }
    if (error?.name === 'AbortError') {
      throw new ApiError('The request was cancelled.', { code: 'ABORTED' });
    }
    throw new ApiError(
      "Couldn't reach the contact service. Please check your internet connection and try again.",
      { code: 'NETWORK_ERROR' },
    );
  } finally {
    window.clearTimeout(timer);
    signal?.removeEventListener('abort', forwardAbort);
  }

  let body = null;
  const rawText = await response.text().catch(() => '');
  if (rawText) {
    try {
      body = JSON.parse(rawText);
    } catch {
      body = null;
    }
  }

  if (!response.ok) {
    const fallback =
      STATUS_FALLBACKS[response.status] ||
      (response.status >= 500
        ? 'The server could not save your message right now. Please try again shortly.'
        : 'Your message could not be sent. Please check the form and try again.');

    const message =
      typeof body?.message === 'string' && body.message.trim() ? body.message.trim() : fallback;

    throw new ApiError(message, {
      status: response.status,
      errors: normalizeServerErrors(body?.errors),
      code: `HTTP_${response.status}`,
    });
  }

  // A 2xx response without an explicit success flag is treated as a failure so
  // we never claim a message was saved when the server did not confirm it.
  if (!body || body.success !== true) {
    throw new ApiError(
      'The server response was unclear, so your message could not be confirmed as sent. Please try again.',
      { status: response.status, code: 'INVALID_RESPONSE' },
    );
  }

  return {
    success: true,
    message: typeof body.message === 'string' ? body.message : '',
    data: body.data || null,
  };
}

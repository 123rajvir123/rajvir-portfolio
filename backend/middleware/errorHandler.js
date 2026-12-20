/**
 * Central error handler. Always returns JSON and never leaks stack traces or
 * database details to clients.
 */
export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  let statusCode = err.statusCode || err.status || 500;
  let message = 'Something went wrong on the server. Please try again later.';
  let errors;

  // Malformed JSON body from express.json()
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    statusCode = 400;
    message = 'Invalid JSON payload.';
  } else if (err.type === 'entity.too.large') {
    statusCode = 413;
    message = 'Request payload is too large.';
  } else if (err.name === 'ValidationError' && err.errors) {
    // Mongoose schema validation fallback
    statusCode = 422;
    message = 'Please review the submitted fields and try again.';
    errors = Object.values(err.errors).map((item) => ({
      field: item.path,
      message: item.message,
    }));
  } else if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid request data.';
  } else if (err.code === 11000) {
    statusCode = 409;
    message = 'This record already exists.';
  } else if (statusCode < 500) {
    message = err.message || 'Request could not be completed.';
  }

  if (statusCode >= 500 && process.env.NODE_ENV !== 'test') {
    console.error('[error]', err.stack || err);
  }

  const payload = { success: false, message };
  if (errors) payload.errors = errors;

  return res.status(statusCode).json(payload);
}

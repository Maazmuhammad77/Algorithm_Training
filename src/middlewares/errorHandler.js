import env from '../config/env.js';

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  const status = err.status || err.statusCode || 500;
  const isServerError = status >= 500;

  if (isServerError) {
    console.error('[error]', err);
  }

  const body = {
    success: false,
    message: isServerError && env.isProduction ? 'Internal server error' : err.message || 'Something went wrong',
  };

  if (err.details !== undefined) body.details = err.details;
  if (err.errors && Array.isArray(err.errors)) {
    body.details = err.errors.map((e) => ({ field: e.path, message: e.message }));
  }

  res.status(status).json(body);
}

export default errorHandler;

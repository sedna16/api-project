const axios = require('axios');

function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  if (err.statusCode) {
    return res.status(err.statusCode).json({
      error: err.message,
      ...(err.details !== undefined && { details: err.details }),
    });
  }

  if (axios.isAxiosError(err)) {
    if (err.code === 'ECONNABORTED') {
      return res.status(504).json({ error: 'Upstream request timed out' });
    }
    return res.status(502).json({
      error: 'Upstream request failed',
      details: err.response?.status,
    });
  }

  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
}

function createError(statusCode, message, details) {
  const err = new Error(message);
  err.statusCode = statusCode;
  if (details !== undefined) {
    err.details = details;
  }
  return err;
}

module.exports = { errorHandler, createError };

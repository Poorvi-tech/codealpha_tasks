const ApiError = require('../utils/ApiError');
const { logger } = require('../utils/logger');

function notFoundHandler(req, res, next) {
  next(new ApiError(404, `Route not found: ${req.originalUrl}`));
}

function errorHandler(err, req, res, next) {
  logger.error(err.message);

  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      details: err.details || null,
    });
  }

  return res.status(500).json({
    success: false,
    message: 'Internal Server Error',
  });
}

module.exports = { notFoundHandler, errorHandler };

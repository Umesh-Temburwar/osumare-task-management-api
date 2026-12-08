import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

export function errorHandler(err, req, res, next) {
  // Handle malformed JSON body from express.json()
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_JSON',
        message: 'Malformed JSON in request body',
      },
    });
  }

  // Handle payload too large
  if (err.type === 'entity.too.large') {
    return res.status(413).json({
      success: false,
      error: {
        code: 'PAYLOAD_TOO_LARGE',
        message: 'Request body exceeds the maximum allowed size',
      },
    });
  }

  if (err instanceof ApiError) {
    const errorPayload = {
      code: err.code,
      message: err.message,
    };
    if (err.details) {
      errorPayload.details = err.details;
    }
    return res.status(err.statusCode).json({
      success: false,
      error: errorPayload,
    });
  }

  if (env.nodeEnv !== 'test') {
    console.error('[Unhandled Error]', err.message);
  }

  return res.status(500).json({
    success: false,
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected error occurred',
    },
  });
}

import { RateLimiterMemory } from 'rate-limiter-flexible';

const limiter = new RateLimiterMemory({
  points: 60, // 60 requests
  duration: 60 // per 60 seconds per IP
});

export function rateLimitMiddleware(req, res, next) {
  const key = req.ip || req.headers['x-forwarded-for'] || 'global';
  limiter
    .consume(key)
    .then(() => next())
    .catch(() => {
      res.status(429).json({
        error: 'Too many requests, please slow down.'
      });
    });
}


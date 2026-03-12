import express from 'express';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { createCorsMiddleware } from './middleware/cors.js';
import { rateLimitMiddleware } from './middleware/rateLimit.js';
import searchRouter from './routes/search.js';
import uploadRouter from './routes/upload.js';
import emailRouter from './routes/email.js';
import jobsRouter from './routes/jobs.js';
import healthRouter from './routes/health.js';
import scheduleRouter from './routes/schedule.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(helmet());
app.use(express.json({ limit: '1mb' }));
app.use(createCorsMiddleware());
app.use(rateLimitMiddleware);

app.get('/', (req, res) => {
  res.send('Job Hunter AI backend is running.');
});

app.use('/api', searchRouter);
app.use('/api', uploadRouter);
app.use('/api', emailRouter);
app.use('/api', jobsRouter);
app.use('/api', healthRouter);
app.use('/api', scheduleRouter);

app.use((err, req, res, next) => {
  // eslint-disable-next-line no-console
  console.error('Unhandled error', err);
  res.status(500).json({ error: 'Internal server error' });
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`Job Hunter AI backend listening on port ${port}`);
  });
}

export default app;


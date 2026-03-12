import express from 'express';
import { getCachedJobs } from '../services/cacheService.js';

const router = express.Router();

router.get('/jobs', (req, res) => {
  const { jobs, metadata } = getCachedJobs();
  return res.json({
    jobs: jobs || [],
    metadata: metadata || null
  });
});

export default router;


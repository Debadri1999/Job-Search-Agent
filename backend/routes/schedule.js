import express from 'express';
import cron from 'node-cron';
import { getCachedJobs } from '../services/cacheService.js';
import { sendJobsEmail, isEmailConfigured } from '../services/emailService.js';

const router = express.Router();

let currentTask = null;
let currentConfig = {
  enabled: false,
  email: null,
  // Default: every 12 hours at 8am and 8pm server time
  cronExpression: '0 8,20 * * *'
};

function scheduleTask() {
  if (currentTask) {
    currentTask.stop();
    currentTask = null;
  }

  if (!currentConfig.enabled || !isEmailConfigured()) {
    return;
  }

  currentTask = cron.schedule(currentConfig.cronExpression, async () => {
    try {
      const { jobs } = getCachedJobs();
      if (!jobs || !jobs.length) return;

      await sendJobsEmail({
        to: currentConfig.email,
        jobs,
        subjectPrefix: '🔍 Scheduled Job Digest'
      });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Scheduled email failed', err);
    }
  });
}

router.post('/schedule', (req, res) => {
  const { email, enabled, cron_expression } = req.body || {};

  currentConfig = {
    ...currentConfig,
    email: email || currentConfig.email,
    enabled: typeof enabled === 'boolean' ? enabled : currentConfig.enabled,
    cronExpression: cron_expression || currentConfig.cronExpression
  };

  scheduleTask();

  return res.json({
    status: 'ok',
    schedule: currentConfig
  });
});

router.get('/schedule', (req, res) => {
  return res.json({
    schedule: currentConfig,
    running: Boolean(currentTask)
  });
});

export default router;


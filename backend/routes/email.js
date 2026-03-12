import express from 'express';
import { getCachedJobs } from '../services/cacheService.js';
import { sendJobsEmail, isEmailConfigured } from '../services/emailService.js';
import { buildEmailDigestHtml } from '../templates/emailDigest.js';

const router = express.Router();

router.post('/send-email', async (req, res) => {
  try {
    const { email, jobs, use_latest = false, subject_prefix } = req.body || {};

    const jobsToSend = use_latest
      ? getCachedJobs().jobs || []
      : jobs || [];

    if (!jobsToSend.length) {
      return res.status(400).json({ error: 'No jobs to email' });
    }

    if (!isEmailConfigured()) {
      const generatedAt = new Date().toLocaleString();
      const html = buildEmailDigestHtml(jobsToSend, generatedAt);
      return res.status(503).json({
        error: 'Email not configured',
        html_download: Buffer.from(html, 'utf8').toString('base64')
      });
    }

    const result = await sendJobsEmail({
      to: email,
      jobs: jobsToSend,
      subjectPrefix: subject_prefix || '🔍 Job Digest'
    });

    return res.json({
      status: 'sent',
      message_id: result.messageId
    });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Error in /api/send-email', err);
    return res.status(500).json({ error: 'Failed to send email' });
  }
});

export default router;


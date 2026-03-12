import express from 'express';
import { isClaudeConfigured } from '../services/claudeService.js';
import { isEmailConfigured } from '../services/emailService.js';

const router = express.Router();

router.get('/health', (req, res) => {
  return res.json({
    status: 'ok',
    version: '1.0.0',
    claude: isClaudeConfigured() ? 'configured' : 'demo',
    email: isEmailConfigured() ? 'configured' : 'demo'
  });
});

export default router;


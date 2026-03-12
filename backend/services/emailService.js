import nodemailer from 'nodemailer';
import { buildEmailDigestHtml } from '../templates/emailDigest.js';

function createTransport() {
  if (!process.env.GMAIL_ADDRESS || !process.env.GMAIL_APP_PASSWORD) {
    return null;
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_ADDRESS,
      pass: process.env.GMAIL_APP_PASSWORD
    }
  });
}

export function isEmailConfigured() {
  return Boolean(
    process.env.GMAIL_ADDRESS && process.env.GMAIL_APP_PASSWORD
  );
}

export async function sendJobsEmail({ to, jobs, subjectPrefix = '🔍 Job Digest' }) {
  const transport = createTransport();
  if (!transport) {
    throw new Error('Email not configured');
  }

  const generatedAt = new Date().toLocaleString();
  const html = buildEmailDigestHtml(jobs, generatedAt);

  const mailOptions = {
    from: `"Job Hunter AI" <${process.env.GMAIL_ADDRESS}>`,
    to: to || process.env.DEFAULT_RECIPIENT || process.env.GMAIL_ADDRESS,
    subject: `${subjectPrefix} – ${jobs.length} new matches`,
    html
  };

  const info = await transport.sendMail(mailOptions);
  return { messageId: info.messageId };
}


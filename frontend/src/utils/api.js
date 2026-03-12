import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const client = axios.create({
  baseURL: API_BASE_URL.replace(/\/$/, ''),
  timeout: 30000
});

export async function searchJobs(payload) {
  const res = await client.post('/api/search', payload);
  return res.data;
}

export async function uploadResumes(formData) {
  const res = await client.post('/api/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return res.data;
}

export async function sendEmailDigest(payload) {
  const res = await client.post('/api/send-email', payload);
  return res.data;
}

export async function getJobs() {
  const res = await client.get('/api/jobs');
  return res.data;
}

export async function getHealth() {
  const res = await client.get('/api/health');
  return res.data;
}

export async function scheduleDigest(payload) {
  const res = await client.post('/api/schedule', payload);
  return res.data;
}


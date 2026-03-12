import express from 'express';
import multer from 'multer';
import { extractTextFromFile } from '../services/resumeParser.js';

const router = express.Router();

const upload = multer({
  dest: '/tmp',
  limits: {
    files: 3,
    fileSize: 10 * 1024 * 1024
  }
});

router.post('/upload', upload.array('files', 3), async (req, res) => {
  try {
    const files = req.files || [];
    if (!files.length) {
      return res.status(400).json({ error: 'No files uploaded' });
    }

    const resumes = [];

    for (const file of files) {
      // eslint-disable-next-line no-await-in-loop
      const text = await extractTextFromFile(file.path, file.mimetype);
      const preview = text.slice(0, 500);
      const base64 = Buffer.from(text, 'utf8').toString('base64');

      resumes.push({
        filename: file.originalname,
        chars_extracted: text.length,
        preview,
        base64
      });
    }

    return res.json({ resumes });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Error in /api/upload', err);
    return res.status(500).json({ error: 'Failed to process resumes' });
  }
});

export default router;


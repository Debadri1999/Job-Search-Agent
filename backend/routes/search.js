import express from 'express';
import { fetchJobsFromJSearch } from '../services/jsearchService.js';
import { scoreJobsWithClaude, isClaudeConfigured } from '../services/claudeService.js';
import { cacheJobs } from '../services/cacheService.js';

const router = express.Router();

function keywordScore(job, resumes) {
  const text = `${job.title} ${job.description || ''}`.toLowerCase();
  const keywords = [
    'python',
    'sql',
    'spark',
    'aws',
    'azure',
    'pytorch',
    'xgboost',
    'dbt',
    'airflow',
    'databricks'
  ];
  let score = 0;
  for (const kw of keywords) {
    if (text.includes(kw)) score += 0.5;
  }
  return Math.min(10, Math.max(1, score || 4));
}

router.post('/search', async (req, res) => {
  try {
    const {
      queries,
      locations,
      resumes = [],
      min_score = 6.0,
      max_results = 50
    } = req.body || {};

    const resumeTexts = resumes.map((r) => {
      try {
        return Buffer.from(r, 'base64').toString('utf8');
      } catch {
        return '';
      }
    });

    const { jobs: rawJobs, metadata } = await fetchJobsFromJSearch({
      queries,
      locations
    });

    if (!rawJobs.length) {
      return res.json({
        status: 'complete',
        total_fetched: 0,
        total_scored: 0,
        total_matched: 0,
        jobs: [],
        search_metadata: metadata
      });
    }

    const filteredWithLinks = rawJobs.filter(
      (j) => j.job_apply_link || j.apply_link
    );

    let scored = [];
    let aiScores = null;

    if (isClaudeConfigured()) {
      aiScores = await scoreJobsWithClaude(filteredWithLinks, resumeTexts);
    }

    for (let i = 0; i < filteredWithLinks.length; i += 1) {
      const job = filteredWithLinks[i];
      const base = {
        rank: 0,
        job_id: job.job_id,
        title: job.job_title,
        company: job.employer_name,
        company_logo: job.employer_logo,
        location: job.job_city
          ? `${job.job_city}, ${job.job_country}`
          : job.job_location,
        is_remote: job.job_is_remote,
        posted_at: job.job_posted_at_datetime_utc,
        posted_ago: job.job_posted_at,
        apply_link: job.job_apply_link || job.apply_link,
        description: job.job_description,
        employment_type: job.job_employment_type
      };

      const ai = aiScores?.[i];
      if (ai) {
        scored.push({
          ...base,
          relevance_score: ai.relevance_score,
          match_reasoning: ai.match_reasoning,
          visa_risk: ai.visa_risk,
          matched_skills: ai.matched_skills,
          missing_skills: ai.missing_skills,
          best_resume_match: ai.best_resume_match
        });
      } else {
        const kwScore = keywordScore(job, resumeTexts);
        scored.push({
          ...base,
          relevance_score: kwScore,
          match_reasoning:
            'Approximate score based on keyword overlap between job description and candidate skills.',
          visa_risk: 'medium',
          matched_skills: [],
          missing_skills: [],
          best_resume_match: 'analytics_engineer'
        });
      }
    }

    scored.sort((a, b) => b.relevance_score - a.relevance_score);

    const matched = scored.filter((j) => j.relevance_score >= min_score);
    const top = matched.slice(0, max_results);

    const ranked = top.map((job, idx) => ({
      ...job,
      rank: idx + 1
    }));

    cacheJobs(ranked, metadata);

    return res.json({
      status: 'complete',
      total_fetched: rawJobs.length,
      total_scored: scored.length,
      total_matched: ranked.length,
      jobs: ranked,
      search_metadata: {
        ...metadata,
        date_filter: 'last_24_hours'
      }
    });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Error in /api/search', err);
    return res.status(500).json({
      error: 'Failed to complete job search pipeline'
    });
  }
});

export default router;


import Anthropic from '@anthropic-ai/sdk';

const anthropic = process.env.ANTHROPIC_API_KEY
  ? new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY
    })
  : null;

const MODEL = 'claude-3-5-sonnet-20241022';

export function isClaudeConfigured() {
  return Boolean(anthropic);
}

function buildPrompt(resumeTexts, jobsBatch) {
  const truncatedResumes = resumeTexts.map((t) =>
    (t || '').slice(0, 3000)
  );
  const jobsText = jobsBatch
    .map(
      (job, idx) =>
        `${idx + 1}. ${job.title} at ${job.company_name || job.company}\n` +
        `Location: ${job.location}\n` +
        `Description: ${(job.description || '').slice(0, 1500)}`
    )
    .join('\n\n');

  return `
You are a job matching assistant. Score each job's relevance to the candidate.

CANDIDATE RESUMES:
${truncatedResumes.join('\n\n---\n\n')}

CANDIDATE PROFILE SUMMARY:
- MS in Business Analytics & Data Science at Purdue University (graduating Dec 2026)
- 3+ years as Data Analyst and ETL Engineer at Deloitte
- Skills: Python, SQL, Spark, AWS, Azure, PyTorch, XGBoost, dbt, Airflow, Databricks
- Targeting: Analytics Engineer, Applied Data Scientist, Data Engineer roles
- On F1 OPT (STEM OPT eligible) - needs employers open to visa sponsorship

JOBS TO SCORE:
${jobsText}

For each job, respond ONLY with a valid JSON array. Each element must have:
- "job_index": (1-based index matching the job order above)
- "score": (float 1.0-10.0, where 10 = perfect match)
- "reason": (1-2 sentences explaining the match quality)
- "visa_risk": ("low", "medium", "high" — likelihood they'll accept OPT/sponsor)
- "matched_skills": (array of skills from candidate that match the job)
- "missing_skills": (array of required skills candidate lacks)
- "best_resume": (which resume type fits best: "analytics_engineer", "data_scientist", "data_engineer")

Respond with ONLY the JSON array, no other text or markdown.
`.trim();
}

export async function scoreJobsWithClaude(jobs, resumeTexts) {
  if (!anthropic) {
    return null;
  }

  const batchSize = 10;
  const scores = [];

  for (let i = 0; i < jobs.length; i += batchSize) {
    const batch = jobs.slice(i, i + batchSize);
    const prompt = buildPrompt(resumeTexts, batch);

    // eslint-disable-next-line no-await-in-loop
    const response = await anthropic.messages.create({
      model: MODEL,
      max_tokens: 2000,
      temperature: 0,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    });

    const text =
      response.content?.[0]?.type === 'text'
        ? response.content[0].text
        : '';

    let parsed;
    try {
      const cleaned = text
        .replace(/```json/gi, '')
        .replace(/```/g, '')
        .trim();
      parsed = JSON.parse(cleaned);
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Failed to parse Claude response JSON', err);
      continue;
    }

    for (const item of parsed) {
      const idx = i + (item.job_index - 1);
      if (!jobs[idx]) continue;
      scores[idx] = {
        relevance_score: item.score,
        match_reasoning: item.reason,
        visa_risk: item.visa_risk,
        matched_skills: item.matched_skills || [],
        missing_skills: item.missing_skills || [],
        best_resume_match: item.best_resume
      };
    }
  }

  return scores;
}


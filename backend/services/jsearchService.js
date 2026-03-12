import axios from 'axios';

const JSEARCH_BASE_URL = 'https://jsearch.p.rapidapi.com/search';

// Default 16 queries from spec
export const DEFAULT_SEARCH_QUERIES = [
  'Analytics Engineer',
  'Analytics Engineer entry level',
  'Analytics Engineer SQL dbt',
  'Applied Data Scientist',
  'Data Scientist entry level',
  'Data Scientist machine learning',
  'Junior Data Scientist',
  'Data Engineer',
  'Data Engineer entry level',
  'Data Engineer Python SQL',
  'ETL Engineer',
  'Business Intelligence Engineer',
  'ML Engineer entry level',
  'Data Analyst Python',
  'MLOps Engineer',
  'AI Engineer entry level'
];

function buildParams(query, location = 'United States') {
  return {
    query: `${query} in ${location}`,
    page: '1',
    num_pages: '2',
    date_posted: 'today', // 24h hard filter (non-negotiable)
    employment_types: 'FULLTIME',
    country: 'us'
  };
}

export async function fetchJobsFromJSearch({
  queries = DEFAULT_SEARCH_QUERIES,
  locations = ['United States'],
  delayMs = 500
}) {
  const apiKey = process.env.RAPIDAPI_KEY;
  if (!apiKey) {
    return { jobs: [], metadata: { demoMode: true } };
  }

  const allResults = [];
  let queriesExecuted = 0;

  for (const query of queries) {
    for (const location of locations) {
      const params = buildParams(query, location);
      try {
        const response = await axios.get(JSEARCH_BASE_URL, {
          params,
          headers: {
            'x-rapidapi-key': apiKey,
            'x-rapidapi-host': 'jsearch.p.rapidapi.com'
          }
        });

        const jobs = response.data?.data || [];
        allResults.push(...jobs);
        queriesExecuted += 1;
      } catch (err) {
        // Fail softly per spec: frontend handles partial results and errors
        // eslint-disable-next-line no-console
        console.error('JSearch API error for query', query, location, err.message);
      }

      // Rate limiting: 500ms between calls
      // eslint-disable-next-line no-await-in-loop
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }

  const { uniqueJobs, totalDeduped } = dedupeJobs(allResults);

  return {
    jobs: uniqueJobs,
    metadata: {
      queries_executed: queriesExecuted,
      total_fetched: allResults.length,
      total_deduped: totalDeduped,
      sources:
        'LinkedIn, Indeed, Glassdoor, ZipRecruiter (via Google for Jobs)',
      date_filter: 'last_24_hours'
    }
  };
}

function dedupeJobs(jobs) {
  const byId = new Map();
  for (const job of jobs) {
    const id = job.job_id || job.jobId || job.id;
    if (!id) continue;
    if (!byId.has(id)) {
      byId.set(id, job);
    }
  }
  return { uniqueJobs: Array.from(byId.values()), totalDeduped: byId.size };
}


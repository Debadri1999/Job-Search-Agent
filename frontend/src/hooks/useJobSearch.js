import { useState } from 'react';
import { useAppContext } from '../context/AppContext.jsx';
import { searchJobs, getJobs, sendEmailDigest } from '../utils/api.js';

const DEMO_JOBS = [
  {
    rank: 1,
    job_id: 'demo-1',
    title: 'Data Engineer',
    company: 'Goldman Sachs',
    company_logo: '',
    location: 'New York, NY',
    is_remote: false,
    posted_at: new Date().toISOString(),
    posted_ago: '2 hours ago',
    apply_link: 'https://example.com/apply/data-engineer',
    description: 'Work with Python, SQL, Spark, and AWS to build ETL pipelines.',
    employment_type: 'FULLTIME',
    relevance_score: 9.2,
    match_reasoning:
      'Strong match: Python, SQL, Spark, AWS align with candidate ETL experience.',
    visa_risk: 'low',
    matched_skills: ['Python', 'SQL', 'Spark', 'AWS'],
    missing_skills: ['Kafka'],
    best_resume_match: 'data_engineer'
  },
  {
    rank: 2,
    job_id: 'demo-2',
    title: 'Applied Data Scientist',
    company: 'Stripe',
    company_logo: '',
    location: 'Remote — US',
    is_remote: true,
    posted_at: new Date().toISOString(),
    posted_ago: '5 hours ago',
    apply_link: 'https://example.com/apply/data-scientist',
    description:
      'Build ML models with Python, PyTorch, and XGBoost to detect fraud in payments.',
    employment_type: 'FULLTIME',
    relevance_score: 8.7,
    match_reasoning:
      'Excellent match for ML and analytics skills, strong overlap in Python and PyTorch.',
    visa_risk: 'medium',
    matched_skills: ['Python', 'PyTorch', 'XGBoost'],
    missing_skills: ['Kubernetes'],
    best_resume_match: 'data_scientist'
  }
];

export function useJobSearch() {
  const { state, dispatch } = useAppContext();
  const [progressStep, setProgressStep] = useState(0);
  const [progressMessage, setProgressMessage] = useState('');

  const runSearch = async () => {
    try {
      dispatch({ type: 'SET_ERROR', error: null });
      dispatch({ type: 'SET_LOADING', loading: true });
      setProgressStep(1);
      setProgressMessage(
        'Step 1/4: Searching 16 job queries across LinkedIn, Indeed, Glassdoor...'
      );

      const resumesBase64 = state.resumes.map((r) => r.base64);

      const response = await searchJobs({
        resumes: resumesBase64,
        min_score: state.settings.minScore,
        max_results: 50
      });

      if (!response || response.error) {
        throw new Error(response?.error || 'Search failed');
      }

      setProgressStep(2);
      setProgressMessage('Step 2/4: Deduplicating jobs and enforcing 24h filter...');

      setProgressStep(3);
      setProgressMessage(
        'Step 3/4: Scoring unique jobs with AI (or keyword fallback)...'
      );

      setProgressStep(4);
      setProgressMessage('Step 4/4: Ranking and selecting top 50 matches...');

      dispatch({
        type: 'SET_JOBS',
        jobs: response.jobs || [],
        meta: response.search_metadata
      });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', error: err.message });
      // Demo mode fallback
      dispatch({
        type: 'SET_JOBS',
        jobs: DEMO_JOBS,
        meta: {
          demoMode: true,
          date_filter: 'last_24_hours',
          sources:
            'Mock data (enable API keys for live JSearch + Claude scoring)'
        }
      });
    } finally {
      dispatch({ type: 'SET_LOADING', loading: false });
      setTimeout(() => {
        setProgressStep(0);
        setProgressMessage('');
      }, 800);
    }
  };

  const refreshFromCache = async () => {
    const data = await getJobs();
    if (data?.jobs) {
      dispatch({ type: 'SET_JOBS', jobs: data.jobs, meta: data.metadata });
    }
  };

  const sendEmail = async () => {
    const result = await sendEmailDigest({
      use_latest: true,
      email: state.settings.email
    });
    return result;
  };

  return {
    runSearch,
    refreshFromCache,
    sendEmail,
    progressStep,
    progressMessage
  };
}


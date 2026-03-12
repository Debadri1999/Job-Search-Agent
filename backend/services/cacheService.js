let latestJobs = [];
let latestMetadata = null;

export function cacheJobs(jobs, metadata) {
  latestJobs = jobs;
  latestMetadata = {
    ...metadata,
    timestamp: new Date().toISOString()
  };
}

export function getCachedJobs() {
  return {
    jobs: latestJobs,
    metadata: latestMetadata
  };
}


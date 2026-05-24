import { createSelector } from '@reduxjs/toolkit';
import { RootState } from './index';

// Base selectors
const selectJobs = (state: RootState) => state.job.jobs;
const selectJobFilter = (state: RootState) => state.job.filter;

// Memoized selectors
export const selectFilteredJobs = createSelector(
  [selectJobs, selectJobFilter],
  (jobs, filter) => {
    console.log("Filtering jobs via memoized selector...");
    if (!filter) return jobs;
    
    const lowerFilter = filter.toLowerCase();
    return jobs.filter(job => 
      job.title.toLowerCase().includes(lowerFilter) ||
      job.company.toLowerCase().includes(lowerFilter)
    ).sort((a, b) => b.matchScore - a.matchScore);
  }
);

export const selectCvs = (state: RootState) => state.cv.cvs;

export const selectOptimizedCVs = createSelector(
  [selectCvs],
  (cvs) => {
    console.log("Filtering optimized CVs via memoized selector...");
    return cvs.filter(cv => cv.status === "Optimized");
  }
);

export const selectRecommendedJobs = createSelector(
  [selectJobs],
  (jobs) => {
    console.log("Selecting recommended jobs via memoized selector...");
    return jobs.slice(0, 3);
  }
);

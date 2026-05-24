import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Job {
  title: string;
  company: string;
  location: string;
  salary: string;
  matchScore: number;
  aiSummary: string;
  isNew?: boolean;
}

interface JobState {
  jobs: Job[];
  filter: string;
}

const initialState: JobState = {
  jobs: [
    {
      title: "Senior Frontend Engineer",
      company: "Google / YouTube",
      location: "San Francisco, CA (Remote)",
      salary: "$180k - $240k",
      matchScore: 98,
      aiSummary: "The candidate's deep expertise in React and system design perfectly aligns with YouTube's focus on high-performance interfaces.",
      isNew: true,
    },
    {
      title: "Lead UI Developer",
      company: "Vercel",
      location: "San Francisco, CA",
      salary: "$160k - $210k",
      matchScore: 94,
      aiSummary: "Strong portfolio in Next.js and Tailwind CSS matches Vercel's core stack requirements and design-led engineering culture.",
    },
    {
      title: "Product Engineer (AI)",
      company: "OpenAI",
      location: "San Francisco, CA (Hybrid)",
      salary: "$200k - $280k",
      matchScore: 89,
      aiSummary: "Candidate's experience with LLM integration and vector databases provides a strong foundation for this role.",
      isNew: true,
    },
    {
      title: "Fullstack Developer",
      company: "Stripe",
      location: "Dublin, Ireland (Remote)",
      salary: "€90k - €130k",
      matchScore: 82,
      aiSummary: "Proven track record with scalable financial systems and Node.js backend architecture.",
    },
  ],
  filter: '',
};

const jobSlice = createSlice({
  name: 'job',
  initialState,
  reducers: {
    setJobs: (state, action: PayloadAction<Job[]>) => {
      state.jobs = action.payload;
    },
    setFilter: (state, action: PayloadAction<string>) => {
      state.filter = action.payload;
    },
  },
});

export const { setJobs, setFilter } = jobSlice.actions;
export default jobSlice.reducer;

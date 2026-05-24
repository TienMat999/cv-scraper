'use client';

import { useMemo } from "react";
import dynamic from "next/dynamic";
import { useAppSelector } from "@/store/hooks";
import { JobCard } from "@/components/molecules/JobCard";
import { ChevronDown, SlidersHorizontal, LayoutGrid, List } from "lucide-react";

// Lazy load the AnalysisPanel
const AnalysisPanel = dynamic(() => import("@/components/organisms/AnalysisPanel").then(mod => mod.AnalysisPanel), {
  loading: () => <div className="w-[340px] h-[600px] bg-surface-container animate-pulse rounded-lg" />,
  ssr: false
});

export default function Home() {
  const jobs = useAppSelector((state) => state.job.jobs);
  const filter = useAppSelector((state) => state.job.filter);

  // useMemo for expensive filtering/sorting logic
  const filteredJobs = useMemo(() => {
    console.log("Filtering jobs...");
    return jobs.filter(job => 
      job.title.toLowerCase().includes(filter.toLowerCase()) ||
      job.company.toLowerCase().includes(filter.toLowerCase())
    ).sort((a, b) => b.matchScore - a.matchScore);
  }, [jobs, filter]);

  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      {/* Hero Section */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 tracking-tight text-foreground">Find your next role</h1>
        <p className="text-foreground/40 max-w-2xl">
          Nexus AI has analyzed your profile and discovered high-affinity opportunities across the global tech ecosystem.
        </p>
      </div>

      <div className="flex gap-stack-lg">
        {/* Main Content Area */}
        <div className="flex-1 space-y-6">
          {/* Filter Bar */}
          <div className="flex items-center justify-between p-2 rounded-lg bg-surface-container border border-outline-variant">
            <div className="flex items-center gap-1">
              <button className="flex items-center gap-2 px-3 py-1.5 rounded bg-surface-container-highest text-xs font-medium border border-outline-variant hover:bg-surface-container-high transition-colors">
                Direct Apply
                <ChevronDown className="w-3 h-3" />
              </button>
              <button className="flex items-center gap-2 px-3 py-1.5 rounded text-xs font-medium hover:bg-surface-container-highest transition-colors">
                Job Type
                <ChevronDown className="w-3 h-3" />
              </button>
              <button className="flex items-center gap-2 px-3 py-1.5 rounded text-xs font-medium hover:bg-surface-container-highest transition-colors">
                Time Posted
                <ChevronDown className="w-3 h-3" />
              </button>
            </div>
            
            <div className="flex items-center gap-3 px-3">
              <div className="flex items-center gap-1 border-r border-outline-variant pr-3 mr-3">
                <button className="p-1.5 rounded bg-primary/20 text-primary">
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button className="p-1.5 rounded text-foreground/40 hover:bg-surface-container-highest transition-colors">
                  <List className="w-4 h-4" />
                </button>
              </div>
              <button className="flex items-center gap-2 text-xs font-bold text-foreground/60 hover:text-foreground">
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>
            </div>
          </div>

          {/* Jobs Grid */}
          <div>
            <div className="flex items-center justify-between mb-4 px-2">
              <h2 className="text-sm font-bold flex items-center gap-2">
                Matches found
                <span className="w-5 h-5 rounded-full bg-surface-container-highest flex items-center justify-center text-[10px] text-foreground/40 font-geist">{filteredJobs.length}</span>
              </h2>
              <div className="flex items-center gap-2 text-xs text-foreground/40">
                Sort by: 
                <button className="font-bold text-foreground/80 flex items-center gap-1">
                  Highest Match
                  <ChevronDown className="w-3 h-3" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-stack-md">
              {filteredJobs.map((job) => (
                <JobCard key={job.title + job.company} {...job} />
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <button className="px-6 py-2 rounded-full border border-outline-variant bg-surface-container hover:bg-surface-container-high text-xs font-bold transition-all">
                Load More Opportunities
              </button>
            </div>
          </div>
        </div>

        {/* Context Sidebar */}
        <div className="w-[340px] hidden xl:block">
          <AnalysisPanel />
        </div>
      </div>
    </div>
  );
}

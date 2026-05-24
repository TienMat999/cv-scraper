'use client';

import { useMemo, useState } from "react";
import { useAppSelector } from "@/store/hooks";
import { selectOptimizedCVs } from "@/store/selectors";
import { CVCard } from "@/components/molecules/CVCard";
import { JobCard } from "@/components/molecules/JobCard";
import { Button } from "@/components/atoms/Button";
import { Upload, Plus, Filter, ArrowUpDown, Sparkles } from "lucide-react";

export default function CVManagementPage() {
  const cvs = useAppSelector((state) => state.cv.cvs);
  const jobs = useAppSelector((state) => state.job.jobs);
  const optimizedCVs = useAppSelector(selectOptimizedCVs);
  const [selectedCV, setSelectedCV] = useState<string | null>(null);

  // Mock matching logic for demo
  const matchedJobs = useMemo(() => {
    if (!selectedCV) return [];
    return jobs.slice(0, 4); // Just show the first 4 jobs as matches for any selected CV
  }, [selectedCV, jobs]);

  return (
    <div className="p-8 max-w-[1440px] mx-auto space-y-12">
      <section>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2 tracking-tight">CV Management</h1>
            <p className="text-foreground/40 max-w-2xl">
              Upload, analyze and optimize your resumes for better AI matching scores.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2">
              <Upload className="w-4 h-4" />
              Bulk Upload
            </Button>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Add New CV
            </Button>
          </div>
        </div>

        <div className="bg-surface-container rounded-lg border border-outline-variant p-2 mb-8 flex items-center justify-between overflow-x-auto">
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" className="bg-surface-container-highest text-primary">All Resumes</Button>
            <Button variant="ghost" size="sm">Optimized ({optimizedCVs.length})</Button>
            <Button variant="ghost" size="sm">Processing</Button>
            <Button variant="ghost" size="sm">Archived</Button>
          </div>
          <div className="flex items-center gap-2 px-2 border-l border-outline-variant ml-2">
            <Button variant="ghost" size="sm" className="gap-2 text-foreground/60">
              <Filter className="w-3.5 h-3.5" />
              Filter
            </Button>
            <Button variant="ghost" size="sm" className="gap-2 text-foreground/60">
              <ArrowUpDown className="w-3.5 h-3.5" />
              Sort
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {cvs.map((cv) => (
            <CVCard 
              key={cv.name} 
              {...cv} 
              isSelected={selectedCV === cv.name}
              onSelect={() => setSelectedCV(selectedCV === cv.name ? null : cv.name)}
            />
          ))}
          
          {/* Upload Placeholder Card */}
          <button className="flex flex-col items-center justify-center gap-4 p-8 rounded-lg border-2 border-dashed border-outline-variant hover:border-primary/50 hover:bg-primary/5 transition-all group w-full h-full min-h-[160px]">
            <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Plus className="w-6 h-6 text-foreground/40 group-hover:text-primary" />
            </div>
            <div className="text-center">
              <p className="text-sm font-bold">Upload new resume</p>
              <p className="text-xs text-foreground/40">PDF or DOCX (max 5MB)</p>
            </div>
          </button>
        </div>
      </section>

      {selectedCV && (
        <section className="animate-in fade-in slide-in-from-bottom-8 duration-500">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-bold">AI Matched Jobs for <span className="text-primary">{selectedCV}</span></h2>
                <p className="text-xs text-foreground/40">These opportunities match your profile with high accuracy.</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setSelectedCV(null)}>Dismiss</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {matchedJobs.map((job) => (
              <JobCard key={job.title + job.company} {...job} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

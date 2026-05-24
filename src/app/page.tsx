'use client';

import { 
  Users, 
  Target, 
  Search, 
  Calendar,
  ArrowUpRight,
  MoreVertical,
  CheckCircle2,
  Clock,
  Loader2,
  FileText
} from "lucide-react";
import { MetricCard } from "@/components/molecules/MetricCard";
import { Card } from "@/components/atoms/Card";
import { Badge } from "@/components/atoms/Badge";
import { ProgressBar } from "@/components/atoms/ProgressBar";
import { JobCard } from "@/components/molecules/JobCard";
import { useAppSelector } from "@/store/hooks";
import { selectRecommendedJobs } from "@/store/selectors";

const analysisPipeline = [
  { id: 1, name: "CV_Software_Eng.pdf", status: "Matched", score: 92, date: "2 mins ago" },
  { id: 2, name: "Data_Analyst_Resume.docx", status: "Analyzing", score: 45, date: "10 mins ago" },
  { id: 3, name: "Product_Designer_v2.pdf", status: "Parsing", score: 0, date: "15 mins ago" },
  { id: 4, name: "Backend_Specialist.pdf", status: "Matched", score: 88, date: "1 hour ago" },
];

const topSkills = [
  { name: "React / Next.js", percentage: 85, count: 124 },
  { name: "TypeScript", percentage: 72, count: 98 },
  { name: "Node.js", percentage: 58, count: 76 },
  { name: "LLM / AI Engineering", percentage: 45, count: 52 },
  { name: "Rust", percentage: 32, count: 34 },
];

export default function DashboardPage() {
  const recommendedJobs = useAppSelector(selectRecommendedJobs);

  return (
    <div className="p-8 max-w-[1440px] mx-auto space-y-8">
      {/* Hero Section */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Welcome back, thmt2504</h1>
        <p className="text-foreground/40 mt-1">Here&apos;s an overview of your AI recruitment ecosystem today.</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Total Analyzed CVs" 
          value="12,842" 
          change="+12.5%" 
          icon={Users} 
          trend="up" 
        />
        <MetricCard 
          title="Avg Match Score" 
          value="85%" 
          change="+2.3%" 
          icon={Target} 
          trend="up" 
        />
        <MetricCard 
          title="Active Job Hunts" 
          value="24" 
          change="Stable" 
          icon={Search} 
          trend="neutral" 
        />
        <MetricCard 
          title="Upcoming Interviews" 
          value="6" 
          change="-2" 
          icon={Calendar} 
          trend="down" 
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* CV Analysis Pipeline */}
        <div className="xl:col-span-2 space-y-4">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-sm font-bold uppercase tracking-widest text-primary font-geist">Tiến trình Phân tích CV</h2>
            <button className="text-foreground/40 hover:text-foreground">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
          <Card className="bg-surface-container-low border-outline-variant overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant bg-surface-container-high/50">
                    <th className="px-6 py-4 text-xs font-bold text-foreground/60 uppercase tracking-wider font-geist">Candidate / File</th>
                    <th className="px-6 py-4 text-xs font-bold text-foreground/60 uppercase tracking-wider font-geist">Status</th>
                    <th className="px-6 py-4 text-xs font-bold text-foreground/60 uppercase tracking-wider font-geist">AI Confidence</th>
                    <th className="px-6 py-4 text-xs font-bold text-foreground/60 uppercase tracking-wider font-geist">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {analysisPipeline.map((item) => (
                    <tr key={item.id} className="hover:bg-surface-container-high/30 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded bg-surface-container-highest flex items-center justify-center text-foreground/40 group-hover:text-primary transition-colors">
                            <FileText className="w-4 h-4" />
                          </div>
                          <span className="text-sm font-medium">{item.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {item.status === "Matched" ? (
                            <Badge variant="success" className="gap-1 px-2 py-0.5">
                              <CheckCircle2 className="w-3 h-3" />
                              Matched
                            </Badge>
                          ) : item.status === "Analyzing" ? (
                            <Badge variant="secondary" className="gap-1 px-2 py-0.5 animate-pulse">
                              <Loader2 className="w-3 h-3 animate-spin" />
                              Analyzing
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="gap-1 px-2 py-0.5">
                              <Clock className="w-3 h-3" />
                              Parsing
                            </Badge>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3 min-w-[120px]">
                          <ProgressBar value={item.score} className="flex-1 h-1.5" />
                          <span className="text-xs font-bold font-geist w-8">{item.score}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs text-foreground/40">
                        {item.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 border-t border-outline-variant bg-surface-container-high/20 flex justify-center">
              <button className="text-xs font-bold text-primary hover:underline">View Full Pipeline</button>
            </div>
          </Card>
        </div>

        {/* Top Extracted Skills */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-sm font-bold uppercase tracking-widest text-primary font-geist">Top Kỹ năng trích xuất</h2>
            <ArrowUpRight className="w-4 h-4 text-foreground/40" />
          </div>
          <Card className="p-6 bg-surface-container-low border-outline-variant space-y-6">
            {topSkills.map((skill) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between items-end">
                  <span className="text-sm font-medium">{skill.name}</span>
                  <span className="text-[10px] text-foreground/40 font-bold font-geist">{skill.count} Profiles</span>
                </div>
                <div className="relative h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
                  <div 
                    className="absolute left-0 top-0 h-full bg-gradient-to-r from-primary to-secondary transition-all duration-1000"
                    style={{ width: `${skill.percentage}%` }}
                  />
                </div>
              </div>
            ))}
            <div className="pt-4 text-center">
              <p className="text-[10px] text-foreground/40 italic">Aggregated from 12,842 processed candidates</p>
            </div>
          </Card>
        </div>
      </div>

      {/* Top Job Recommendations */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-sm font-bold uppercase tracking-widest text-primary font-geist">Gợi ý Công việc Hàng đầu</h2>
          <button className="text-xs font-bold text-foreground/40 hover:text-foreground">View all matches</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {recommendedJobs.map((job) => (
            <JobCard key={job.title + job.company} {...job} />
          ))}
        </div>
      </div>
    </div>
  );
}


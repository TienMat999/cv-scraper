'use client';

import { useState, useEffect } from "react";
import { ArrowLeft, Briefcase, Building2, MapPin, DollarSign, Clock, CheckCircle2, XCircle, AlertCircle, Sparkles, Send, Cpu, Globe, Search } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/atoms/Badge";
import { Button } from "@/components/atoms/Button";
import { ProgressBar } from "@/components/atoms/ProgressBar";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle
} from "@/components/atoms/Card";

export default function CVAnalysisPage() {
  const [isCrawling, setIsCrawling] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsCrawling(false);
    }, 3500);

    const interval = setInterval(() => {
      setProgress((prev) => (prev < 100 ? prev + 1 : 100));
    }, 30);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  // Mock data for the demonstration
  const job = {
    title: "Senior Frontend Engineer",
    company: "Vanguard Tech Solutions",
    location: "Ho Chi Minh City, Vietnam (Remote)",
    salary: "$3,500 - $5,000",
    posted: "2 days ago",
    description: `We are looking for a Senior Frontend Engineer to join our core product team. You will be responsible for building high-performance, scalable web applications using React and Next.js.
    
    Key Responsibilities:
    - Lead the development of new features in our SaaS platform.
    - Optimize application for maximum speed and scalability.
    - Collaborate with cross-functional teams to define and design new features.
    - Mentor junior developers and conduct code reviews.`,
    requirements: [
      "5+ years of experience with React/Next.js",
      "Strong understanding of TypeScript and modern CSS",
      "Experience with state management (Zustand, Redux)",
      "Familiarity with AI/ML integration is a plus",
      "Excellent problem-solving skills"
    ]
  };

  const analysis = {
    score: 92,
    categories: [
      { label: "Technical Skills", score: 95 },
      { label: "Experience Level", score: 88 },
      { label: "Cultural Fit", score: 90 },
      { label: "Industry Knowledge", score: 85 }
    ],
    strengths: [
      "Expert-level proficiency in React and Next.js ecosystem.",
      "Extensive experience in building SaaS products similar to Vanguard's.",
      "Strong TypeScript fundamentals and architectural patterns."
    ],
    gaps: [
      "Limited direct experience with GraphQL (used in Vanguard's legacy modules).",
      "Minor discrepancy in years of experience for lead-specific roles."
    ],
    skills: {
      matched: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Zustand", "Node.js"],
      missing: ["GraphQL", "Rust", "System Design (Lead Level)"]
    }
  };

  if (isCrawling) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-8 space-y-8 animate-in fade-in duration-500">
        <div className="relative">
          <div className="w-32 h-32 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Cpu className="w-12 h-12 text-primary animate-pulse" />
          </div>
        </div>
        
        <div className="text-center space-y-4 max-w-md">
          <div className="flex items-center justify-center gap-2 text-primary">
            <Globe className="w-5 h-5 animate-bounce" />
            <h2 className="text-2xl font-bold tracking-tight">Nexus Crawler Active</h2>
          </div>
          <p className="text-foreground/40 text-sm">
            Our AI is currently crawling the job posting and extracting key requirements, skills, and cultural signals for deep-dive analysis.
          </p>
          
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-primary/60">
              <span>{progress < 30 ? "Connecting..." : progress < 60 ? "Crawling Data..." : progress < 90 ? "Extracting Requirements..." : "Finalizing Analysis..."}</span>
              <span>{progress}%</span>
            </div>
            <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-300 ease-out shadow-[0_0_10px_rgba(62,82,255,0.5)]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full max-w-sm pt-8">
           <div className="flex items-center gap-2 text-[10px] text-foreground/30 uppercase font-bold tracking-tighter">
             <Search className="w-3 h-3" />
             Keywords found: 12
           </div>
           <div className="flex items-center gap-2 text-[10px] text-foreground/30 uppercase font-bold tracking-tighter">
             <Sparkles className="w-3 h-3" />
             AI Confidence: 98%
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-[1440px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Back Button & Header */}
      <div className="flex items-center justify-between mb-8">
        <Link href="/" className="flex items-center gap-2 text-foreground/40 hover:text-primary transition-colors group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-bold uppercase tracking-widest font-geist">Back to Job Search</span>
        </Link>
        <div className="flex gap-3">
          <Button variant="outline" className="text-xs font-bold">Export Report</Button>
          <Button className="gap-2 text-xs font-bold bg-primary-container hover:bg-primary-container/80 transition-all shadow-lg shadow-primary/20">
            <Send className="w-4 h-4" />
            Apply Now
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Job Details */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-surface-container rounded-2xl p-8 border border-outline-variant/60 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-5">
                <Briefcase className="w-32 h-32" />
             </div>
             
             <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <Building2 className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold tracking-tight mb-2">{job.title}</h1>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-foreground/60">
                    <span className="flex items-center gap-1.5"><Building2 className="w-4 h-4" /> {job.company}</span>
                    <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {job.location}</span>
                    <span className="flex items-center gap-1.5 font-bold text-primary"><DollarSign className="w-4 h-4" /> {job.salary}</span>
                    <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {job.posted}</span>
                  </div>
                </div>
             </div>

             <div className="space-y-6 pt-6 border-t border-outline-variant/30">
                <div>
                  <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Role Description
                  </h3>
                  <p className="text-foreground/70 leading-relaxed text-sm whitespace-pre-line">
                    {job.description}
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Key Requirements
                  </h3>
                  <ul className="space-y-2">
                    {job.requirements.map((req, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-foreground/70 bg-surface-container-low/50 p-3 rounded-lg border border-outline-variant/20">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
             </div>
          </div>
        </div>

        {/* Right Column: AI Match Analysis */}
        <div className="lg:col-span-5 space-y-6">
          {/* Match Score Card */}
          <Card className="bg-surface-container border-primary/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <Sparkles className="w-6 h-6 text-secondary animate-pulse" />
            </div>
            <CardHeader className="text-center pt-8">
              <CardTitle className="text-sm font-geist uppercase tracking-widest text-primary mb-6">AI Match Analysis</CardTitle>
              <div className="relative inline-flex items-center justify-center">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="58"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-surface-container-highest"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="58"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 58}
                    strokeDashoffset={2 * Math.PI * 58 * (1 - analysis.score / 100)}
                    strokeLinecap="round"
                    className="text-primary transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold font-hanken">{analysis.score}%</span>
                  <span className="text-[10px] font-bold text-primary-container bg-primary/10 px-2 py-0.5 rounded uppercase">High Match</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 px-8 pb-8">
              <div className="grid grid-cols-2 gap-4">
                {analysis.categories.map((cat) => (
                  <div key={cat.label} className="space-y-1.5">
                    <div className="flex justify-between text-[10px] font-bold">
                      <span className="text-foreground/40">{cat.label}</span>
                      <span>{cat.score}%</span>
                    </div>
                    <ProgressBar value={cat.score} className="h-1" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Strengths & Gaps */}
          <div className="grid grid-cols-1 gap-6">
            <Card className="bg-surface-container-low border-outline-variant/40">
              <CardHeader className="p-5 pb-0">
                <CardTitle className="text-sm font-bold flex items-center gap-2 text-success">
                  <CheckCircle2 className="w-4 h-4" />
                  Candidate Strengths
                </CardTitle>
              </CardHeader>
              <CardContent className="p-5 space-y-3">
                {analysis.strengths.map((str, i) => (
                  <div key={i} className="text-xs text-foreground/60 leading-relaxed flex gap-2">
                    <div className="w-1 h-1 rounded-full bg-success mt-1.5 shrink-0" />
                    {str}
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-surface-container-low border-outline-variant/40">
              <CardHeader className="p-5 pb-0">
                <CardTitle className="text-sm font-bold flex items-center gap-2 text-warning">
                  <AlertCircle className="w-4 h-4" />
                  Identified Gaps
                </CardTitle>
              </CardHeader>
              <CardContent className="p-5 space-y-3">
                {analysis.gaps.map((gap, i) => (
                  <div key={i} className="text-xs text-foreground/60 leading-relaxed flex gap-2">
                    <div className="w-1 h-1 rounded-full bg-warning mt-1.5 shrink-0" />
                    {gap}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Detailed Skill Comparison */}
          <Card className="bg-surface-container border-outline-variant/60">
            <CardHeader className="p-5">
              <CardTitle className="text-sm font-bold">Skill Match Check</CardTitle>
            </CardHeader>
            <CardContent className="p-5 pt-0 space-y-6">
              <div>
                <p className="text-[10px] font-bold text-foreground/40 uppercase mb-3">Matched Skills</p>
                <div className="flex flex-wrap gap-2">
                  {analysis.skills.matched.map((skill) => (
                    <Badge key={skill} variant="secondary" className="bg-primary/10 text-primary border-primary/20 gap-1 text-[10px]">
                      <CheckCircle2 className="w-3 h-3" />
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[10px] font-bold text-foreground/40 uppercase mb-3">Missing/Desired Skills</p>
                <div className="flex flex-wrap gap-2">
                  {analysis.skills.missing.map((skill) => (
                    <Badge key={skill} variant="outline" className="border-warning/20 text-warning/70 gap-1 text-[10px]">
                      <XCircle className="w-3 h-3" />
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

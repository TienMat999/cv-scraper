import { memo } from "react";
import Link from "next/link";
import { Briefcase, MapPin, DollarSign, Zap, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/atoms/Badge";
import { Button } from "@/components/atoms/Button";
import { Avatar } from "@/components/atoms/Avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/atoms/Card";

interface JobCardProps {
  title: string;
  company: string;
  location: string;
  salary: string;
  matchScore: number;
  aiSummary: string;
  isNew?: boolean;
}

export const JobCard = memo(function JobCard({ title, company, location, salary, matchScore, aiSummary, isNew }: JobCardProps) {
  return (
    <Card className="group relative overflow-hidden flex flex-col h-full border-outline-variant/60 hover:bg-surface-container-high/40 transition-colors">
      {/* Scanline accent */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-primary to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
      
      <CardHeader className="p-5 pb-2">
        <div className="flex justify-between items-start gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <CardTitle className="group-hover:text-primary transition-colors">{title}</CardTitle>
              {isNew && (
                <Badge variant="secondary" className="h-4.5 px-1.5 text-[8px]">New</Badge>
              )}
            </div>
            <CardDescription className="flex items-center gap-1 font-medium">
              <Briefcase className="w-3 h-3" />
              {company}
            </CardDescription>
          </div>
          <div className="flex flex-col items-end gap-1 shrink-0">
            <Badge variant={matchScore >= 90 ? "primary" : "outline"} className="px-2 py-0.5">
              {matchScore}% Match
            </Badge>
            <span className="text-[9px] font-geist text-foreground/30 uppercase tracking-tighter">AI Analysis</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-5 pt-2 flex-1">
        <div className="grid grid-cols-2 gap-2 mb-4">
          <div className="flex items-center gap-1.5 text-[11px] text-foreground/50">
            <MapPin className="w-3 h-3" />
            {location}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-foreground/50">
            <DollarSign className="w-3 h-3" />
            {salary}
          </div>
        </div>

        <div className="relative p-3 rounded-lg bg-background/40 border border-outline-variant/30 group-hover:bg-background/60 transition-colors">
          <p className="text-[11px] leading-relaxed text-foreground/70 italic">
            &quot;{aiSummary}&quot;
          </p>
          <Zap className="absolute -bottom-1 -right-1 w-6 h-6 text-primary/5 group-hover:text-primary/10 transition-colors" />
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0 justify-between items-center">
        <div className="flex items-center -space-x-2">
          <Avatar fallback="JD" className="w-6 h-6 text-[8px] border-2 border-surface-container" />
          <Avatar fallback="AS" className="w-6 h-6 text-[8px] border-2 border-surface-container" />
          <Avatar fallback="MK" className="w-6 h-6 text-[8px] border-2 border-surface-container" />
          <div className="w-6 h-6 rounded-full border-2 border-surface-container bg-primary/20 flex items-center justify-center text-[8px] font-bold text-primary">
            +12
          </div>
        </div>
        
        <Link href="/cv-analysis">
          <Button variant="ghost" size="sm" className="h-8 gap-1 text-[11px] font-bold text-primary/80 hover:text-primary hover:bg-primary/10 transition-all">
            View Details
            <ArrowUpRight className="w-3 h-3" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
});


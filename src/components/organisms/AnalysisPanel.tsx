import { FileText, Cpu, Sparkles, Wand2, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/atoms/Badge";
import { ProgressBar } from "@/components/atoms/ProgressBar";
import { Button } from "@/components/atoms/Button";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/atoms/Card";

export function AnalysisPanel() {
  const keywords = ["React", "TypeScript", "Node.js", "Next.js", "Tailwind CSS", "PostgreSQL", "AI/ML", "Python"];

  return (
    <div className="sticky top-28 space-y-6">
      <Card className="glass border-primary/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Cpu className="w-24 h-24" />
        </div>
        
        <CardHeader className="p-6">
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-secondary" />
            Context Analysis
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6 p-6 pt-0">
          <div>
            <p className="text-[10px] font-geist text-primary uppercase tracking-widest mb-3">Active CV</p>
            <div className="flex items-center gap-3 p-3 rounded bg-surface-container-highest/50 border border-outline-variant group hover:border-primary/30 transition-colors">
              <div className="w-8 h-8 rounded bg-secondary/20 flex items-center justify-center">
                <FileText className="w-4 h-4 text-secondary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold truncate">Nguyen_Van_A_Frontend.pdf</p>
                <p className="text-[10px] text-foreground/40">Updated 2h ago &bull; 1.2MB</p>
              </div>
            </div>
          </div>

          <div>
            <p className="text-[10px] font-geist text-primary uppercase tracking-widest mb-3">Extracted Keywords</p>
            <div className="flex flex-wrap gap-2">
              {keywords.map((kw) => (
                <Badge key={kw} variant="outline" className="hover:border-primary/30 hover:bg-primary/5 cursor-default transition-colors">
                  {kw}
                </Badge>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-outline-variant/40">
            <p className="text-[10px] font-geist text-primary uppercase tracking-widest mb-4">Matching Efficiency</p>
            <div className="space-y-4">
              {[
                { label: "Technical Fit", score: 94 },
                { label: "Experience Level", score: 88 },
                { label: "Location/Remote", score: 100 },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-[10px] mb-1.5">
                    <span className="text-foreground/50 font-medium">{item.label}</span>
                    <span className="font-bold text-primary">{item.score}%</span>
                  </div>
                  <ProgressBar value={item.score} className="h-1.5" />
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-surface-container border-outline-variant/60">
        <CardHeader className="p-6">
          <CardTitle className="text-sm flex items-center gap-2">
            <Wand2 className="w-4 h-4 text-primary" />
            AI Cover Letter
          </CardTitle>
          <CardDescription className="text-xs leading-relaxed mt-1.5">
            Generate a tailored cover letter based on the current selection.
          </CardDescription>
        </CardHeader>
        <CardFooter className="p-6 pt-0">
          <Button variant="outline" className="w-full gap-2 text-[11px] font-bold h-9">
            Generate with AI
          </Button>
        </CardFooter>
      </Card>

      <div className="flex items-center gap-2 p-3 rounded-full bg-secondary/5 border border-secondary/10 justify-center">
        <CheckCircle2 className="w-4 h-4 text-secondary" />
        <span className="text-[9px] font-bold text-secondary uppercase tracking-widest">Status: Fully Optimized</span>
      </div>
    </div>
  );
}

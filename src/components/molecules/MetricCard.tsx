import { memo } from "react";
import { LucideIcon } from "lucide-react";
import { Card } from "@/components/atoms/Card";

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
}

export const MetricCard = memo(function MetricCard({ title, value, change, icon: Icon, trend }: MetricCardProps) {
  return (
    <Card className="p-6 bg-surface-container-low border-outline-variant hover:border-primary/50 transition-all group">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 rounded bg-surface-container-highest text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
          <Icon className="w-5 h-5" />
        </div>
        {change && (
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
            trend === "up" ? "bg-emerald-500/10 text-emerald-500" : 
            trend === "down" ? "bg-rose-500/10 text-rose-500" : 
            "bg-foreground/10 text-foreground/40"
          }`}>
            {change}
          </span>
        )}
      </div>
      <div>
        <p className="text-xs text-foreground/40 font-medium uppercase tracking-wider mb-1 font-geist">{title}</p>
        <h3 className="text-2xl font-bold tracking-tight text-foreground">{value}</h3>
      </div>
    </Card>
  );
});


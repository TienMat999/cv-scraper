import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "primary" | "secondary" | "outline" | "success" | "warning";
}

function Badge({ className, variant = "primary", ...props }: BadgeProps) {
  const variants = {
    primary: "bg-primary/10 text-primary border-primary/20",
    secondary: "bg-secondary/20 text-secondary border-secondary/30",
    outline: "border-outline-variant text-foreground/60",
    success: "bg-emerald-500/20 text-emerald-500 border-emerald-500/30",
    warning: "bg-amber-500/20 text-amber-500 border-amber-500/30",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider font-geist transition-colors",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

export { Badge };

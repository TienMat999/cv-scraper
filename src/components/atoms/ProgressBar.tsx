import * as React from "react";
import { cn } from "@/lib/utils";

export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
}

function ProgressBar({ className, value, ...props }: ProgressBarProps) {
  return (
    <div
      className={cn(
        "h-1 w-full bg-surface-container-highest rounded-full overflow-hidden",
        className
      )}
      {...props}
    >
      <div
        className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}

export { ProgressBar };

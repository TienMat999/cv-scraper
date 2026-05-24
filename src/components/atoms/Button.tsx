import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const variants = {
      primary: "bg-primary text-on-primary shadow-lg shadow-primary/20 hover:bg-primary/90",
      secondary: "bg-secondary/20 text-secondary border border-secondary/30 hover:bg-secondary/30",
      outline: "border border-outline-variant bg-surface-container hover:bg-surface-container-high text-foreground/80",
      ghost: "text-foreground/60 hover:bg-surface-container-high hover:text-foreground",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-xs font-medium",
      md: "px-4 py-2 text-sm font-bold",
      lg: "px-6 py-3 text-base font-bold",
      icon: "p-2",
    };

    return (
      <button
        className={cn(
          "inline-flex items-center justify-center rounded transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none",
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };

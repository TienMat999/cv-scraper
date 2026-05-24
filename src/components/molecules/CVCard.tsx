"use client";

import { useState, memo } from "react";
import Link from "next/link";
import { FileText, MoreVertical, Calendar, Eye, Download, Trash2 } from "lucide-react";
import { Badge } from "@/components/atoms/Badge";
import { Button } from "@/components/atoms/Button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/atoms/Card";

interface CVCardProps {
  name: string;
  updatedAt: string;
  status: "Optimized" | "Processing" | "Needs Review";
  matches: number;
  isSelected?: boolean;
  onSelect?: () => void;
}

export const CVCard = memo(function CVCard({ name, updatedAt, status, matches, isSelected, onSelect }: CVCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  const statusMap = {
    Optimized: "success",
    Processing: "secondary",
    "Needs Review": "warning",
  } as const;

  return (
    <Card 
      className={`group flex flex-col h-full hover:bg-surface-container-high/40 transition-all border-outline-variant/60 cursor-pointer ${
        isSelected ? "ring-2 ring-primary border-primary bg-primary/5" : ""
      }`}
      onClick={onSelect}
    >
      <CardHeader className="p-5 pb-3">
        <div className="flex justify-between items-start relative">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:scale-110 transition-transform">
              <FileText className="w-5 h-5 text-primary" />
            </div>
            <div className="min-w-0">
              <CardTitle className="group-hover:text-primary transition-colors truncate max-w-[150px] text-sm">
                {name}
              </CardTitle>
              <div className="flex items-center gap-1.5 text-[10px] text-foreground/40 font-geist uppercase tracking-wider mt-0.5">
                <Calendar className="w-3 h-3" />
                {updatedAt}
              </div>
            </div>
          </div>
          
          <div className="relative">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="h-8 w-8 text-foreground/40 hover:text-foreground hover:bg-surface-container-highest"
            >
              <MoreVertical className="w-4 h-4" />
            </Button>

            {isOpen && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setIsOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-40 bg-surface-container-highest border border-outline-variant rounded-lg shadow-2xl z-20 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                  <button className="w-full flex items-center gap-2 px-3 py-2.5 text-[11px] font-bold text-foreground/70 hover:bg-primary/10 hover:text-primary transition-colors text-left">
                    <Eye className="w-3.5 h-3.5" /> View CV
                  </button>
                  <button className="w-full flex items-center gap-2 px-3 py-2.5 text-[11px] font-bold text-foreground/70 hover:bg-primary/10 hover:text-primary transition-colors text-left">
                    <Download className="w-3.5 h-3.5" /> Download
                  </button>
                  <button className="w-full flex items-center gap-2 px-3 py-2.5 text-[11px] font-bold text-red-500/70 hover:bg-red-500/10 hover:text-red-500 transition-colors text-left border-t border-outline-variant/40">
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-5 pt-0 flex-1">
        {/* Placeholder for small visual insight if needed */}
      </CardContent>

      <CardFooter className="p-5 pt-0 flex items-center justify-between mt-auto">
        <Badge variant={statusMap[status]} className="text-[9px] px-2 py-0.5">
          {status}
        </Badge>
        <Link 
          href="/cv-analysis" 
          className="text-[10px] text-foreground/40 font-geist hover:text-primary transition-colors flex items-center gap-1 group/matches"
        >
          <span className="text-foreground/80 font-bold group-hover/matches:text-primary transition-colors">{matches}</span> 
          AI Matches
        </Link>
      </CardFooter>
    </Card>
  );
});


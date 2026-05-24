'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  FileText, 
  Search, 
  LogOut,
  PlusCircle
} from "lucide-react";
import { Avatar } from "@/components/atoms/Avatar";
import { Button } from "@/components/atoms/Button";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: FileText, label: "CV Management", href: "/cv-management" },
  { icon: Search, label: "Job Search", href: "/jobs" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-sidebar border-r border-outline-variant bg-surface-container-low flex flex-col z-50">
      <div className="p-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-primary-container flex items-center justify-center">
            <span className="text-on-primary font-bold">N</span>
          </div>
          <div>
            <h1 className="text-lg font-bold leading-none">Nexus AI</h1>
            <p className="text-[10px] text-primary tracking-widest uppercase font-geist">Recruitment Suite</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded transition-colors group ${
                isActive
                  ? "bg-primary/10 text-primary border-l-4 border-primary" 
                  : "text-foreground/60 hover:bg-surface-container-high hover:text-foreground"
              }`}
            >
              <item.icon className={`w-5 h-5 ${isActive ? "text-primary" : "text-foreground/40 group-hover:text-foreground"}`} />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}

        <div className="px-4 mt-6">
          <Link href="/upload">
            <Button className="w-full gap-2">
              <PlusCircle className="w-5 h-5" />
              <span>Add CV</span>
            </Button>
          </Link>
        </div>
      </nav>

      <div className="p-4 border-t border-outline-variant">
        <div className="flex items-center gap-3 p-3 rounded bg-surface-container-lowest">
          <Avatar fallback="TM" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">thmt2504</p>
            <p className="text-xs text-foreground/40 truncate">Recruiter Pro</p>
          </div>
          <button className="text-foreground/40 hover:text-foreground transition-colors">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}

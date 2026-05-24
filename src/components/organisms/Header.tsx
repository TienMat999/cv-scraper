import { Search, Bell, Upload } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { Input } from "@/components/atoms/Input";
import { Badge } from "@/components/atoms/Badge";

export function Header() {
  return (
    <header className="sticky top-0 h-20 bg-background/80 backdrop-blur-md border-b border-outline-variant px-8 flex items-center justify-between z-40">
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
          <Input 
            type="text" 
            placeholder="Search candidates, skills, or jobs..." 
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          {["Remote", "Full-time", "Exp: 3-5y"].map((tag) => (
            <Badge key={tag} variant="outline" className="cursor-pointer hover:bg-surface-container-high transition-colors w-[100px] flex gap-2 items-center">
              {tag}
              <span className="w-1 h-1 rounded-full bg-primary" />
            </Badge>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-secondary border border-background" />
        </Button>
        <Button className="gap-2">
          <Upload className="w-4 h-4" />
          Add CV
        </Button>
      </div>
    </header>
  );
}

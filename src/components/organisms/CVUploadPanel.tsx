import { Upload, FileUp } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardFooter 
} from "@/components/atoms/Card";

export function CVUploadPanel() {
  return (
    <Card className="bg-surface-container/20 rounded-2xl border-2 border-dashed border-outline-variant p-8 md:p-12 flex flex-col items-center justify-center text-center group hover:border-primary/50 hover:bg-primary/5 transition-all">
      <CardHeader className="flex flex-col items-center p-0 mb-6">
        <div className="w-16 h-16 rounded-full bg-surface-container-highest flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner">
          <Upload className="w-8 h-8 text-primary" />
        </div>
        <CardTitle className="text-2xl font-bold tracking-tight">Select a resume to upload</CardTitle>
        <CardDescription className="text-foreground/40 mt-2 max-w-sm leading-relaxed">
          Nexus AI supports PDF, DOCX, and TXT formats. Your data is processed securely and encrypted.
        </CardDescription>
      </CardHeader>
      
      <CardContent className="flex flex-col md:flex-row gap-4 p-0 mt-8 w-full justify-center">
        <Button variant="outline" className="gap-2 h-11 px-8">
          <FileUp className="w-4 h-4" />
          Choose File
        </Button>
        <Button className="gap-2 h-11 px-8 shadow-xl shadow-primary/20">
          Start Analysis
        </Button>
      </CardContent>
      
      <CardFooter className="p-0 mt-10">
        <p className="text-[10px] text-foreground/20 font-geist uppercase tracking-[0.25em] font-bold">
          Maximum file size: 5MB &bull; PDF, DOCX, TXT
        </p>
      </CardFooter>
    </Card>
  );
}

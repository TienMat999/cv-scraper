import { CVUploadPanel } from "@/components/organisms/CVUploadPanel";

export default function UploadPage() {
  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      <h1 className="text-4xl font-bold mb-8 tracking-tight">Upload Resume</h1>
      <CVUploadPanel />
    </div>
  );
}

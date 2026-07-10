import { useEffect, useState } from "react";
import { Sparkles, Copy, Download } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { resumeService } from "../../services/resumeService";
import { coverLetterService } from "../../services/coverLetterService";
import { Resume } from "../../types";

export default function CoverLetterBuilderPage() {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [resumeId, setResumeId] = useState("");
  const [company, setCompany] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [hiringManager, setHiringManager] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [tone, setTone] = useState<"professional" | "formal" | "friendly">("professional");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    resumeService.list({ limit: 50 }).then((r) => {
      setResumes(r.resumes);
      if (r.resumes[0]) setResumeId(r.resumes[0]._id);
    });
  }, []);

  const generate = async () => {
    setLoading(true);
    setError("");
    try {
      const letter = await coverLetterService.generate({ resumeId, company, jobTitle, hiringManager, jobDescription, tone });
      setResult(letter.content);
    } catch (err: any) {
      setError(err?.response?.data?.message || "Couldn't generate the cover letter. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
      <Card className="space-y-4">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Cover Letter Generator</h1>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Base Resume</label>
          <select className="input-field" value={resumeId} onChange={(e) => setResumeId(e.target.value)}>
            {resumes.length === 0 && <option value="">No resumes yet — create one first</option>}
            {resumes.map((r) => (
              <option key={r._id} value={r._id}>{r.title}</option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Company" value={company} onChange={(e) => setCompany(e.target.value)} />
          <Input label="Job Title" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} />
          <Input label="Hiring Manager (optional)" value={hiringManager} onChange={(e) => setHiringManager(e.target.value)} />
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Tone</label>
            <select className="input-field" value={tone} onChange={(e) => setTone(e.target.value as any)}>
              <option value="professional">Professional</option>
              <option value="formal">Formal</option>
              <option value="friendly">Friendly</option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Job Description</label>
          <textarea className="input-field min-h-40" value={jobDescription} onChange={(e) => setJobDescription(e.target.value)} placeholder="Paste the job description here..." />
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <Button onClick={generate} isLoading={loading} disabled={!resumeId} className="w-full">
          <Sparkles className="h-4 w-4" /> Generate Cover Letter
        </Button>
      </Card>

      <Card>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-slate-900 dark:text-white">Preview</h2>
          {result && (
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => navigator.clipboard.writeText(result)}>
                <Copy className="h-4 w-4" /> Copy
              </Button>
              <Button variant="secondary" onClick={() => downloadTxt(result, `${company || "cover-letter"}.txt`)}>
                <Download className="h-4 w-4" /> Download
              </Button>
            </div>
          )}
        </div>
        {result ? (
          <div className="whitespace-pre-wrap rounded-xl border border-slate-200 p-5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
            {result}
          </div>
        ) : (
          <p className="text-sm text-slate-500 dark:text-slate-400">Your generated cover letter will appear here.</p>
        )}
      </Card>
    </div>
  );
}

function downloadTxt(text: string, filename: string) {
  const blob = new Blob([text], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

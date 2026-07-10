import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { resumeService } from "../../services/resumeService";
import { Resume } from "../../types";

interface OptimizationResult {
  missingKeywords: string[];
  improvedSummary: string;
  improvedBulletPoints: { original: string; improved: string }[];
  recommendedSkills: string[];
  recommendedCertifications: string[];
  recommendedProjects: string[];
}

export default function ResumeOptimizerPage() {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [resumeId, setResumeId] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState<OptimizationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    resumeService.list({ limit: 50 }).then((r) => {
      setResumes(r.resumes);
      if (r.resumes[0]) setResumeId(r.resumes[0]._id);
    });
  }, []);

  const optimize = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await resumeService.optimize(resumeId, jobDescription);
      setResult(res as OptimizationResult);
    } catch (err: any) {
      setError(err?.response?.data?.message || "Optimization failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Resume Optimizer</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Tailor an existing resume to a specific job description.</p>
      </div>

      <Card className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Resume to Optimize</label>
          <select className="input-field" value={resumeId} onChange={(e) => setResumeId(e.target.value)}>
            {resumes.length === 0 && <option value="">No resumes yet — create one first</option>}
            {resumes.map((r) => (
              <option key={r._id} value={r._id}>{r.title}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Job Description</label>
          <textarea className="input-field min-h-40" value={jobDescription} onChange={(e) => setJobDescription(e.target.value)} />
        </div>
        {error && <p className="text-sm text-red-500">{error}</p>}
        <Button onClick={optimize} isLoading={loading} disabled={!resumeId} className="w-full">
          <Sparkles className="h-4 w-4" /> Optimize Resume
        </Button>
      </Card>

      {result && (
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">Improved Summary</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">{result.improvedSummary}</p>
          </Card>

          <Card>
            <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">Missing Keywords</h3>
            <div className="flex flex-wrap gap-2">
              {result.missingKeywords?.map((k) => (
                <span key={k} className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 dark:bg-red-900/20 dark:text-red-400">{k}</span>
              ))}
            </div>
          </Card>

          <Card className="md:col-span-2">
            <h3 className="mb-3 font-semibold text-slate-900 dark:text-white">Improved Bullet Points</h3>
            <div className="space-y-3">
              {result.improvedBulletPoints?.map((b, i) => (
                <div key={i} className="rounded-lg border border-slate-200 p-3 text-sm dark:border-slate-800">
                  <p className="text-slate-400 line-through">{b.original}</p>
                  <p className="mt-1 font-medium text-slate-800 dark:text-slate-100">{b.improved}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">Recommended Skills</h3>
            <div className="flex flex-wrap gap-2">
              {result.recommendedSkills?.map((s) => (
                <span key={s} className="rounded-full bg-primary-50 px-2.5 py-1 text-xs font-medium text-primary dark:bg-primary/10">{s}</span>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">Recommended Certifications & Projects</h3>
            <ul className="list-inside list-disc space-y-1 text-sm text-slate-600 dark:text-slate-400">
              {result.recommendedCertifications?.map((c, i) => <li key={`c${i}`}>{c}</li>)}
              {result.recommendedProjects?.map((p, i) => <li key={`p${i}`}>{p}</li>)}
            </ul>
          </Card>
        </div>
      )}
    </div>
  );
}

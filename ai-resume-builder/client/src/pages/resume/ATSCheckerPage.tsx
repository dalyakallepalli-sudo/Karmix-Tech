import { useState } from "react";
import { ScanSearch, CheckCircle2, XCircle, AlertTriangle } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { resumeService } from "../../services/resumeService";
import { ATSAnalysis } from "../../types";

export default function ATSCheckerPage() {
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState<ATSAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const analyze = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await resumeService.analyze(resumeText, jobDescription);
      setAnalysis(result);
    } catch (err: any) {
      setError(err?.response?.data?.message || "Analysis failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const scoreColor = (score: number) => (score >= 80 ? "text-green-500" : score >= 50 ? "text-amber-500" : "text-red-500");

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">ATS Checker</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Paste your resume and a job description to see how ATS software will score it.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Resume Text</label>
            <textarea className="input-field min-h-56" value={resumeText} onChange={(e) => setResumeText(e.target.value)} placeholder="Paste your resume content here..." />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Job Description</label>
            <textarea className="input-field min-h-40" value={jobDescription} onChange={(e) => setJobDescription(e.target.value)} placeholder="Paste the target job description..." />
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button onClick={analyze} isLoading={loading} className="w-full">
            <ScanSearch className="h-4 w-4" /> Analyze Resume
          </Button>
        </Card>

        <div className="space-y-6">
          {analysis ? (
            <>
              <Card className="text-center">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">ATS Score</p>
                <p className={`text-5xl font-extrabold ${scoreColor(analysis.atsScore)}`}>{analysis.atsScore}</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">out of 100</p>
              </Card>

              <Card>
                <h3 className="mb-3 font-semibold text-slate-900 dark:text-white">Keyword Match ({analysis.keywordMatch?.matchPercentage}%)</h3>
                <div className="mb-3 flex flex-wrap gap-2">
                  {analysis.keywordMatch?.matched?.map((k) => (
                    <span key={k} className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700 dark:bg-green-900/20 dark:text-green-400">{k}</span>
                  ))}
                </div>
                <p className="mb-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">Missing keywords</p>
                <div className="flex flex-wrap gap-2">
                  {analysis.keywordMatch?.missing?.map((k) => (
                    <span key={k} className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 dark:bg-red-900/20 dark:text-red-400">{k}</span>
                  ))}
                </div>
              </Card>

              <Card>
                <h3 className="mb-3 flex items-center gap-2 font-semibold text-slate-900 dark:text-white"><CheckCircle2 className="h-4 w-4 text-green-500" /> Strengths</h3>
                <ul className="list-inside list-disc space-y-1 text-sm text-slate-600 dark:text-slate-400">
                  {analysis.strengths?.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </Card>

              <Card>
                <h3 className="mb-3 flex items-center gap-2 font-semibold text-slate-900 dark:text-white"><XCircle className="h-4 w-4 text-red-500" /> Weaknesses</h3>
                <ul className="list-inside list-disc space-y-1 text-sm text-slate-600 dark:text-slate-400">
                  {analysis.weaknesses?.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </Card>

              <Card>
                <h3 className="mb-3 flex items-center gap-2 font-semibold text-slate-900 dark:text-white"><AlertTriangle className="h-4 w-4 text-amber-500" /> Suggestions</h3>
                <ul className="list-inside list-disc space-y-1 text-sm text-slate-600 dark:text-slate-400">
                  {analysis.suggestions?.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </Card>
            </>
          ) : (
            <Card className="flex h-full items-center justify-center text-center text-sm text-slate-500 dark:text-slate-400">
              Your ATS analysis results will appear here.
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

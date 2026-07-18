import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FileText, Mail, TrendingUp, Plus, ScanSearch, Sparkles } from "lucide-react";
import { Card, Skeleton } from "../../components/ui/Card";
import { resumeService } from "../../services/resumeService";
import { coverLetterService } from "../../services/coverLetterService";
import { Resume, CoverLetter } from "../../types";

export default function DashboardHome() {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [coverLetters, setCoverLetters] = useState<CoverLetter[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([resumeService.list({ limit: 5 }), coverLetterService.list()])
      .then(([resumeRes, letters]) => {
        setResumes(resumeRes.resumes);
        setCoverLetters(letters);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const stats = [
    { label: "Resumes Created", value: resumes.length, icon: FileText },
    { label: "Cover Letters", value: coverLetters.length, icon: Mail },
    { label: "Avg. ATS Score", value: resumes.length ? Math.round(resumes.reduce((s, r) => s + (r.atsScore || 0), 0) / resumes.length) : "—", icon: TrendingUp },
  ];

  const quickActions = [
    { to: "/dashboard/resume-builder", label: "New Resume", icon: Plus },
    { to: "/dashboard/cover-letter", label: "New Cover Letter", icon: Mail },
    { to: "/dashboard/ats-checker", label: "Check ATS Score", icon: ScanSearch },
    { to: "/dashboard/optimizer", label: "Optimize Resume", icon: Sparkles },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Here's an overview of your resume activity.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <Card key={label} className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary dark:bg-primary/10">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{loading ? "—" : value}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
            </div>
          </Card>
        ))}
      </div>

      <div>
        <h2 className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-300">Quick Actions</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map(({ to, label, icon: Icon }) => (
            <Link key={to} to={to} className="card flex flex-col items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white">
                <Icon className="h-4 w-4" />
              </div>
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{label}</p>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900 dark:text-white">Recent Resumes</h2>
            <Link to="/dashboard/history" className="text-xs font-medium text-primary hover:underline">View all</Link>
          </div>
          {loading ? (
            <div className="space-y-3">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}</div>
          ) : resumes.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">No resumes yet. Create your first one!</p>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {resumes.map((r) => (
                <li key={r._id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{r.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{new Date(r.updatedAt).toLocaleDateString()}</p>
                  </div>
                  <span className="rounded-full bg-primary-50 px-2.5 py-1 text-xs font-medium text-primary dark:bg-primary/10">
                    {r.template}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900 dark:text-white">Recent Cover Letters</h2>
            <Link to="/dashboard/history" className="text-xs font-medium text-primary hover:underline">View all</Link>
          </div>
          {loading ? (
            <div className="space-y-3">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}</div>
          ) : coverLetters.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">No cover letters yet.</p>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {coverLetters.slice(0, 5).map((c) => (
                <li key={c._id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{c.jobTitle} @ {c.company}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{new Date(c.updatedAt).toLocaleDateString()}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}

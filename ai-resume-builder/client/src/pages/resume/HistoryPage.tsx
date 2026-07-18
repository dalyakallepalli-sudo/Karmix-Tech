import { useEffect, useState } from "react";
import { Download, Trash2, Search, FileText, Copy } from "lucide-react";
import { Card, Skeleton } from "../../components/ui/Card";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { resumeService } from "../../services/resumeService";
import { Resume } from "../../types";

export default function HistoryPage() {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    resumeService
      .list({ search })
      .then((r) => setResumes(r.resumes))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    const t = setTimeout(load, 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const remove = async (id: string) => {
    if (!confirm("Delete this resume permanently?")) return;
    await resumeService.remove(id);
    setResumes((prev) => prev.filter((r) => r._id !== id));
  };

  const duplicate = async (r: Resume) => {
    const copy = await resumeService.create({ title: `${r.title} (Copy)`, template: r.template, content: r.content });
    setResumes((prev) => [copy, ...prev]);
  };

  const rename = async (r: Resume) => {
    const title = prompt("New title", r.title);
    if (!title) return;
    const updated = await resumeService.update(r._id, { title });
    setResumes((prev) => prev.map((x) => (x._id === r._id ? updated : x)));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">History</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">All your saved resumes in one place.</p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input placeholder="Search resumes..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-40 w-full" />)}</div>
      ) : resumes.length === 0 ? (
        <Card className="py-16 text-center text-sm text-slate-500 dark:text-slate-400">No resumes found.</Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resumes.map((r) => (
            <Card key={r._id} className="flex flex-col">
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary dark:bg-primary/10">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">{r.title}</p>
                  <p className="text-xs capitalize text-slate-500 dark:text-slate-400">{r.template} · v{r.version}</p>
                </div>
              </div>
              <p className="mb-4 text-xs text-slate-400">Updated {new Date(r.updatedAt).toLocaleDateString()}</p>
              <div className="mt-auto flex flex-wrap gap-2">
                <a href={resumeService.exportPdfUrl(r._id)} target="_blank" rel="noreferrer" className="btn-secondary px-3 py-1.5 text-xs">
                  <Download className="h-3.5 w-3.5" /> PDF
                </a>
                <a href={resumeService.exportDocxUrl(r._id)} target="_blank" rel="noreferrer" className="btn-secondary px-3 py-1.5 text-xs">
                  <Download className="h-3.5 w-3.5" /> DOCX
                </a>
                <button onClick={() => rename(r)} className="btn-secondary px-3 py-1.5 text-xs">Rename</button>
                <button onClick={() => duplicate(r)} className="btn-secondary px-3 py-1.5 text-xs"><Copy className="h-3.5 w-3.5" /></button>
                <Button variant="danger" onClick={() => remove(r._id)} className="px-3 py-1.5 text-xs">
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

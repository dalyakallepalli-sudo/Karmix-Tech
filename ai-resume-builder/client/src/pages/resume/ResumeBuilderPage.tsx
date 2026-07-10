import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Sparkles, Plus, Trash2 } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { resumeService } from "../../services/resumeService";
import { TemplateName } from "../../types";

const steps = [
  "Personal Information",
  "Education",
  "Experience",
  "Projects",
  "Skills",
  "Achievements",
  "Certificates",
  "Languages",
  "Summary",
];

const templates: TemplateName[] = ["classic", "modern", "minimal", "professional", "corporate", "creative"];

interface WizardState {
  personalInfo: { fullName: string; email: string; phone: string; address: string; linkedin: string; github: string; portfolio: string };
  education: { institution: string; degree: string; startDate: string; endDate: string }[];
  experience: { company: string; role: string; startDate: string; endDate: string; bullets: string }[];
  projects: { name: string; techStack: string; bullets: string }[];
  skills: string;
  achievements: string;
  certificates: { name: string; issuer: string; date: string }[];
  languages: string;
  targetRole: string;
  template: TemplateName;
}

const initialState: WizardState = {
  personalInfo: { fullName: "", email: "", phone: "", address: "", linkedin: "", github: "", portfolio: "" },
  education: [{ institution: "", degree: "", startDate: "", endDate: "" }],
  experience: [{ company: "", role: "", startDate: "", endDate: "", bullets: "" }],
  projects: [{ name: "", techStack: "", bullets: "" }],
  skills: "",
  achievements: "",
  certificates: [{ name: "", issuer: "", date: "" }],
  languages: "",
  targetRole: "",
  template: "modern",
};

export default function ResumeBuilderPage() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<WizardState>(initialState);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const handleGenerate = async () => {
    setGenerating(true);
    setError("");
    try {
      const resume = await resumeService.generate({
        personalInfo: data.personalInfo,
        education: data.education.filter((e) => e.institution),
        experience: data.experience
          .filter((e) => e.company)
          .map((e) => ({ ...e, bullets: e.bullets.split("\n").filter(Boolean) })),
        projects: data.projects
          .filter((p) => p.name)
          .map((p) => ({ ...p, techStack: p.techStack.split(",").map((t) => t.trim()).filter(Boolean), bullets: p.bullets.split("\n").filter(Boolean) })),
        skills: data.skills.split(",").map((s) => s.trim()).filter(Boolean),
        achievements: data.achievements.split("\n").filter(Boolean),
        certificates: data.certificates.filter((c) => c.name),
        languages: data.languages.split(",").map((s) => s.trim()).filter(Boolean),
        targetRole: data.targetRole,
        template: data.template,
      });
      navigate(`/dashboard/history?highlight=${resume._id}`);
    } catch (err: any) {
      setError(err?.response?.data?.message || "Resume generation failed. Please try again.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Resume Builder</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Step {step + 1} of {steps.length}: {steps[step]}</p>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
        </div>
      </div>

      <Card>
        {step === 0 && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Full Name" value={data.personalInfo.fullName} onChange={(e) => setData({ ...data, personalInfo: { ...data.personalInfo, fullName: e.target.value } })} />
            <Input label="Email" type="email" value={data.personalInfo.email} onChange={(e) => setData({ ...data, personalInfo: { ...data.personalInfo, email: e.target.value } })} />
            <Input label="Phone" value={data.personalInfo.phone} onChange={(e) => setData({ ...data, personalInfo: { ...data.personalInfo, phone: e.target.value } })} />
            <Input label="Address" value={data.personalInfo.address} onChange={(e) => setData({ ...data, personalInfo: { ...data.personalInfo, address: e.target.value } })} />
            <Input label="LinkedIn" value={data.personalInfo.linkedin} onChange={(e) => setData({ ...data, personalInfo: { ...data.personalInfo, linkedin: e.target.value } })} />
            <Input label="GitHub" value={data.personalInfo.github} onChange={(e) => setData({ ...data, personalInfo: { ...data.personalInfo, github: e.target.value } })} />
            <Input label="Portfolio" value={data.personalInfo.portfolio} onChange={(e) => setData({ ...data, personalInfo: { ...data.personalInfo, portfolio: e.target.value } })} />
            <Input label="Target Role" placeholder="e.g. Senior Frontend Engineer" value={data.targetRole} onChange={(e) => setData({ ...data, targetRole: e.target.value })} />
          </div>
        )}

        {step === 1 && (
          <RepeatingSection
            items={data.education}
            onAdd={() => setData({ ...data, education: [...data.education, { institution: "", degree: "", startDate: "", endDate: "" }] })}
            onRemove={(i) => setData({ ...data, education: data.education.filter((_, idx) => idx !== i) })}
            render={(item, i) => (
              <div className="grid gap-3 sm:grid-cols-2">
                <Input label="Institution" value={item.institution} onChange={(e) => updateArrayItem(data, setData, "education", i, "institution", e.target.value)} />
                <Input label="Degree" value={item.degree} onChange={(e) => updateArrayItem(data, setData, "education", i, "degree", e.target.value)} />
                <Input label="Start Date" value={item.startDate} onChange={(e) => updateArrayItem(data, setData, "education", i, "startDate", e.target.value)} />
                <Input label="End Date" value={item.endDate} onChange={(e) => updateArrayItem(data, setData, "education", i, "endDate", e.target.value)} />
              </div>
            )}
          />
        )}

        {step === 2 && (
          <RepeatingSection
            items={data.experience}
            onAdd={() => setData({ ...data, experience: [...data.experience, { company: "", role: "", startDate: "", endDate: "", bullets: "" }] })}
            onRemove={(i) => setData({ ...data, experience: data.experience.filter((_, idx) => idx !== i) })}
            render={(item, i) => (
              <div className="grid gap-3 sm:grid-cols-2">
                <Input label="Company" value={item.company} onChange={(e) => updateArrayItem(data, setData, "experience", i, "company", e.target.value)} />
                <Input label="Role" value={item.role} onChange={(e) => updateArrayItem(data, setData, "experience", i, "role", e.target.value)} />
                <Input label="Start Date" value={item.startDate} onChange={(e) => updateArrayItem(data, setData, "experience", i, "startDate", e.target.value)} />
                <Input label="End Date" value={item.endDate} onChange={(e) => updateArrayItem(data, setData, "experience", i, "endDate", e.target.value)} />
                <div className="col-span-full">
                  <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">What did you do? (one point per line)</label>
                  <textarea className="input-field min-h-20" value={item.bullets} onChange={(e) => updateArrayItem(data, setData, "experience", i, "bullets", e.target.value)} />
                </div>
              </div>
            )}
          />
        )}

        {step === 3 && (
          <RepeatingSection
            items={data.projects}
            onAdd={() => setData({ ...data, projects: [...data.projects, { name: "", techStack: "", bullets: "" }] })}
            onRemove={(i) => setData({ ...data, projects: data.projects.filter((_, idx) => idx !== i) })}
            render={(item, i) => (
              <div className="grid gap-3 sm:grid-cols-2">
                <Input label="Project Name" value={item.name} onChange={(e) => updateArrayItem(data, setData, "projects", i, "name", e.target.value)} />
                <Input label="Tech Stack (comma separated)" value={item.techStack} onChange={(e) => updateArrayItem(data, setData, "projects", i, "techStack", e.target.value)} />
                <div className="col-span-full">
                  <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Highlights (one per line)</label>
                  <textarea className="input-field min-h-20" value={item.bullets} onChange={(e) => updateArrayItem(data, setData, "projects", i, "bullets", e.target.value)} />
                </div>
              </div>
            )}
          />
        )}

        {step === 4 && (
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Skills (comma separated)</label>
            <textarea className="input-field min-h-24" placeholder="React, TypeScript, Node.js, SQL..." value={data.skills} onChange={(e) => setData({ ...data, skills: e.target.value })} />
          </div>
        )}

        {step === 5 && (
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Achievements (one per line)</label>
            <textarea className="input-field min-h-24" value={data.achievements} onChange={(e) => setData({ ...data, achievements: e.target.value })} />
          </div>
        )}

        {step === 6 && (
          <RepeatingSection
            items={data.certificates}
            onAdd={() => setData({ ...data, certificates: [...data.certificates, { name: "", issuer: "", date: "" }] })}
            onRemove={(i) => setData({ ...data, certificates: data.certificates.filter((_, idx) => idx !== i) })}
            render={(item, i) => (
              <div className="grid gap-3 sm:grid-cols-3">
                <Input label="Name" value={item.name} onChange={(e) => updateArrayItem(data, setData, "certificates", i, "name", e.target.value)} />
                <Input label="Issuer" value={item.issuer} onChange={(e) => updateArrayItem(data, setData, "certificates", i, "issuer", e.target.value)} />
                <Input label="Date" value={item.date} onChange={(e) => updateArrayItem(data, setData, "certificates", i, "date", e.target.value)} />
              </div>
            )}
          />
        )}

        {step === 7 && (
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Languages (comma separated)</label>
            <Input value={data.languages} onChange={(e) => setData({ ...data, languages: e.target.value })} />
          </div>
        )}

        {step === 8 && (
          <div className="space-y-4">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Choose a template — our AI will write your Professional Summary, refine bullet points, and format everything for ATS compatibility.
            </p>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
              {templates.map((t) => (
                <button
                  key={t}
                  onClick={() => setData({ ...data, template: t })}
                  className={`rounded-xl border-2 p-3 text-center text-xs font-medium capitalize transition ${
                    data.template === t ? "border-primary bg-primary-50 text-primary dark:bg-primary/10" : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            {error && <p className="text-sm text-red-500">{error}</p>}
            <Button onClick={handleGenerate} isLoading={generating} className="w-full">
              <Sparkles className="h-4 w-4" /> Generate Resume with AI
            </Button>
          </div>
        )}
      </Card>

      <div className="flex justify-between">
        <Button variant="secondary" onClick={back} disabled={step === 0}>
          <ChevronLeft className="h-4 w-4" /> Back
        </Button>
        {step < steps.length - 1 && (
          <Button onClick={next}>
            Next <ChevronRight className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}

function RepeatingSection<T>({
  items,
  onAdd,
  onRemove,
  render,
}: {
  items: T[];
  onAdd: () => void;
  onRemove: (i: number) => void;
  render: (item: T, i: number) => React.ReactNode;
}) {
  return (
    <div className="space-y-4">
      {items.map((item, i) => (
        <div key={i} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          {render(item, i)}
          {items.length > 1 && (
            <button onClick={() => onRemove(i)} className="mt-3 flex items-center gap-1 text-xs font-medium text-red-500 hover:underline">
              <Trash2 className="h-3.5 w-3.5" /> Remove
            </button>
          )}
        </div>
      ))}
      <Button variant="secondary" onClick={onAdd}>
        <Plus className="h-4 w-4" /> Add More
      </Button>
    </div>
  );
}

function updateArrayItem<K extends "education" | "experience" | "projects" | "certificates">(
  data: WizardState,
  setData: (d: WizardState) => void,
  key: K,
  index: number,
  field: string,
  value: string
) {
  const next = [...(data[key] as any[])];
  next[index] = { ...next[index], [field]: value };
  setData({ ...data, [key]: next });
}

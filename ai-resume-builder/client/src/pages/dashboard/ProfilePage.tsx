import { useEffect, useState } from "react";
import { Plus, Trash2, Save } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { api } from "../../services/api";
import { Profile, Education, Experience } from "../../types";

const emptyProfile: Profile = {
  skills: [],
  education: [],
  experience: [],
  projects: [],
  certificates: [],
  achievements: [],
  languages: [],
  interests: [],
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api
      .get("/user/profile")
      .then((r) => setProfile({ ...emptyProfile, ...r.data.profile }))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const save = async () => {
    setSaving(true);
    setSaved(false);
    try {
      await api.put("/user/profile", profile);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } finally {
      setSaving(false);
    }
  };

  const updateEducation = (i: number, field: keyof Education, value: string) => {
    const next = [...profile.education];
    next[i] = { ...next[i], [field]: value };
    setProfile({ ...profile, education: next });
  };

  const updateExperience = (i: number, field: keyof Experience, value: string) => {
    const next = [...profile.experience];
    next[i] = { ...next[i], [field]: value } as Experience;
    setProfile({ ...profile, experience: next });
  };

  if (loading) return <p className="text-sm text-slate-500">Loading profile…</p>;

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Profile</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">This information powers your AI-generated resumes.</p>
        </div>
        <Button onClick={save} isLoading={saving}>
          <Save className="h-4 w-4" /> {saved ? "Saved!" : "Save"}
        </Button>
      </div>

      <Card>
        <h2 className="mb-4 font-semibold text-slate-900 dark:text-white">Personal Information</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Phone" value={profile.phone || ""} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
          <Input label="Address" value={profile.address || ""} onChange={(e) => setProfile({ ...profile, address: e.target.value })} />
          <Input label="LinkedIn" value={profile.linkedin || ""} onChange={(e) => setProfile({ ...profile, linkedin: e.target.value })} />
          <Input label="GitHub" value={profile.github || ""} onChange={(e) => setProfile({ ...profile, github: e.target.value })} />
          <Input label="Portfolio" value={profile.portfolio || ""} onChange={(e) => setProfile({ ...profile, portfolio: e.target.value })} />
          <Input label="Date of Birth" type="date" value={profile.dateOfBirth || ""} onChange={(e) => setProfile({ ...profile, dateOfBirth: e.target.value })} />
        </div>
        <div className="mt-4">
          <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Professional Summary</label>
          <textarea
            className="input-field min-h-24"
            value={profile.professionalSummary || ""}
            onChange={(e) => setProfile({ ...profile, professionalSummary: e.target.value })}
          />
        </div>
      </Card>

      <Card>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-slate-900 dark:text-white">Education</h2>
          <Button variant="secondary" onClick={() => setProfile({ ...profile, education: [...profile.education, { institution: "", degree: "" }] })}>
            <Plus className="h-4 w-4" /> Add
          </Button>
        </div>
        <div className="space-y-4">
          {profile.education.map((ed, i) => (
            <div key={i} className="grid gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800 sm:grid-cols-2">
              <Input label="Institution" value={ed.institution} onChange={(e) => updateEducation(i, "institution", e.target.value)} />
              <Input label="Degree" value={ed.degree} onChange={(e) => updateEducation(i, "degree", e.target.value)} />
              <Input label="Start Date" value={ed.startDate || ""} onChange={(e) => updateEducation(i, "startDate", e.target.value)} />
              <Input label="End Date" value={ed.endDate || ""} onChange={(e) => updateEducation(i, "endDate", e.target.value)} />
              <button
                className="col-span-full flex items-center gap-1 text-xs font-medium text-red-500 hover:underline"
                onClick={() => setProfile({ ...profile, education: profile.education.filter((_, idx) => idx !== i) })}
              >
                <Trash2 className="h-3.5 w-3.5" /> Remove
              </button>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-slate-900 dark:text-white">Experience</h2>
          <Button
            variant="secondary"
            onClick={() =>
              setProfile({ ...profile, experience: [...profile.experience, { company: "", role: "", bullets: [] }] })
            }
          >
            <Plus className="h-4 w-4" /> Add
          </Button>
        </div>
        <div className="space-y-4">
          {profile.experience.map((exp, i) => (
            <div key={i} className="grid gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800 sm:grid-cols-2">
              <Input label="Company" value={exp.company} onChange={(e) => updateExperience(i, "company", e.target.value)} />
              <Input label="Role" value={exp.role} onChange={(e) => updateExperience(i, "role", e.target.value)} />
              <Input label="Start Date" value={exp.startDate || ""} onChange={(e) => updateExperience(i, "startDate", e.target.value)} />
              <Input label="End Date" value={exp.endDate || ""} onChange={(e) => updateExperience(i, "endDate", e.target.value)} />
              <div className="col-span-full">
                <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Key Bullets (one per line)</label>
                <textarea
                  className="input-field min-h-20"
                  value={exp.bullets.join("\n")}
                  onChange={(e) => {
                    const next = [...profile.experience];
                    next[i] = { ...next[i], bullets: e.target.value.split("\n") };
                    setProfile({ ...profile, experience: next });
                  }}
                />
              </div>
              <button
                className="col-span-full flex items-center gap-1 text-xs font-medium text-red-500 hover:underline"
                onClick={() => setProfile({ ...profile, experience: profile.experience.filter((_, idx) => idx !== i) })}
              >
                <Trash2 className="h-3.5 w-3.5" /> Remove
              </button>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="mb-4 font-semibold text-slate-900 dark:text-white">Skills & Languages</h2>
        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Skills (comma separated)</label>
            <textarea
              className="input-field min-h-16"
              value={profile.skills.join(", ")}
              onChange={(e) => setProfile({ ...profile, skills: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Languages (comma separated)</label>
            <Input
              value={profile.languages.join(", ")}
              onChange={(e) => setProfile({ ...profile, languages: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })}
            />
          </div>
        </div>
      </Card>

      <Button onClick={save} isLoading={saving} className="w-full">
        <Save className="h-4 w-4" /> {saved ? "Saved!" : "Save Profile"}
      </Button>
    </div>
  );
}

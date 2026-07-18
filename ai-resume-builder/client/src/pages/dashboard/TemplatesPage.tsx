const templates = [
  { name: "Classic", desc: "Traditional layout, ideal for corporate and finance roles." },
  { name: "Modern", desc: "Clean lines with a subtle accent color — great all-rounder." },
  { name: "Minimal", desc: "Maximum whitespace, typography-first design." },
  { name: "Professional", desc: "Structured sections for experienced professionals." },
  { name: "Corporate", desc: "Formal, conservative styling for enterprise applications." },
  { name: "Creative", desc: "Distinct visual style for design and marketing roles." },
];

export default function TemplatesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Templates</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Pick a template when generating your resume in the builder.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {templates.map((t) => (
          <div key={t.name} className="card">
            <div className="mb-4 flex aspect-[3/4] items-center justify-center rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 text-slate-400 dark:from-slate-800 dark:to-slate-900">
              <span className="text-sm font-medium">{t.name}</span>
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-white">{t.name}</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

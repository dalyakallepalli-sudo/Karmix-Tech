import { Link } from "react-router-dom";
import {
  Sparkles,
  FileCheck2,
  Wand2,
  Download,
  Star,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";
import { PublicNavbar } from "../components/layout/PublicNavbar";

const features = [
  {
    icon: Wand2,
    title: "AI Resume Generation",
    desc: "Turn your raw experience into a polished, ATS-friendly resume with one click.",
  },
  {
    icon: FileCheck2,
    title: "ATS Score Analyzer",
    desc: "See exactly how applicant tracking systems read your resume before you apply.",
  },
  {
    icon: Sparkles,
    title: "Resume Optimizer",
    desc: "Match your resume to any job description and close the keyword gap instantly.",
  },
  {
    icon: Download,
    title: "PDF & DOCX Export",
    desc: "Download pixel-perfect resumes in the format employers expect.",
  },
];

const templates = ["Classic", "Modern", "Minimal", "Professional", "Corporate", "Creative"];

const testimonials = [
  { name: "Priya S.", role: "Product Manager", quote: "Landed three interviews in the first week after rebuilding my resume here." },
  { name: "Daniel K.", role: "Software Engineer", quote: "The ATS checker caught formatting issues I never would have noticed." },
  { name: "Maria G.", role: "Marketing Lead", quote: "The cover letter generator saves me hours for every application." },
];

const faqs = [
  { q: "Is this resume builder really free to start?", a: "Yes — you can build and export your first resume without a credit card." },
  { q: "Will my resume pass ATS software?", a: "Every template is built with ATS-safe formatting, and our checker scores your resume before you apply." },
  { q: "Can I edit my resume after generating it?", a: "Absolutely. Every AI-generated resume opens directly in the builder for full editing." },
];

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen">
      <PublicNavbar />

      {/* Hero */}
      <section className="relative overflow-hidden px-6 pt-20 pb-24 text-center">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[500px] bg-gradient-to-b from-primary-50 to-transparent dark:from-primary/10" />
        <span className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3.5 py-1.5 text-xs font-semibold text-primary dark:bg-primary/10">
          <Sparkles className="h-3.5 w-3.5" /> Powered by AI
        </span>
        <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl md:text-6xl">
          Build a resume that gets you <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">hired faster</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-slate-600 dark:text-slate-300">
          AI-generated, ATS-optimized resumes and cover letters — built in minutes, tailored to every job you apply for.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link to="/register" className="btn-primary px-6 py-3 text-base">
            Build My Resume <ArrowRight className="h-4 w-4" />
          </Link>
          <a href="#features" className="btn-secondary px-6 py-3 text-base">See how it works</a>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="text-center text-3xl font-bold text-slate-900 dark:text-white">Everything you need to land the job</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary dark:bg-primary/10">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mb-1.5 font-semibold text-slate-900 dark:text-white">{title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Templates */}
      <section id="templates" className="bg-white py-20 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center text-3xl font-bold text-slate-900 dark:text-white">Six professionally designed templates</h2>
          <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {templates.map((t) => (
              <div key={t} className="group cursor-pointer">
                <div className="flex aspect-[3/4] items-center justify-center rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 to-slate-100 text-slate-400 shadow-sm transition group-hover:-translate-y-1 group-hover:shadow-cardHover dark:border-slate-700 dark:from-slate-800 dark:to-slate-900">
                  <span className="text-xs font-medium">{t}</span>
                </div>
                <p className="mt-2 text-center text-sm font-medium text-slate-700 dark:text-slate-300">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="text-center text-3xl font-bold text-slate-900 dark:text-white">Loved by job seekers</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="card">
              <div className="mb-3 flex gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300">"{t.quote}"</p>
              <p className="mt-4 text-sm font-semibold text-slate-900 dark:text-white">{t.name}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white py-20 dark:bg-slate-900/40">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-center text-3xl font-bold text-slate-900 dark:text-white">Frequently asked questions</h2>
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => (
              <div key={f.q} className="rounded-xl border border-slate-200 dark:border-slate-800">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-slate-800 dark:text-slate-100"
                >
                  {f.q}
                  <ChevronDown className={`h-4 w-4 transition ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && <p className="px-5 pb-4 text-sm text-slate-600 dark:text-slate-400">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-br from-primary to-secondary px-8 py-16 text-center text-white">
          <h2 className="text-3xl font-bold">Ready to build a resume that stands out?</h2>
          <p className="mt-3 text-primary-50/90">Join thousands of job seekers who've upgraded their applications with AI.</p>
          <Link to="/register" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-primary shadow-sm hover:bg-slate-50">
            Get Started for Free <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-200 px-6 py-10 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
        © {new Date().getFullYear()} ResumeAI. All rights reserved.
      </footer>
    </div>
  );
}

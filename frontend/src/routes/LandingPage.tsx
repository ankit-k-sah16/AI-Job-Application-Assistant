import { ArrowRight, CheckCircle2, FileText, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import { SystemStatusPanel } from "@/features/health/SystemStatusPanel";

const PILLARS = [
  {
    title: "Evidence-Grounded Tailoring",
    description:
      "Every suggested resume edit and skill match links directly to verified profile history—never fabricated claims.",
    icon: FileText,
  },
  {
    title: "Explainable Hybrid Matching",
    description:
      "Transparent breakdown across required skills, preferred skills, semantic relevance, and explicit eligibility.",
    icon: Sparkles,
  },
  {
    title: "Privacy & User Control",
    description:
      "Server-side credentials, private document storage, strict ownership checks, and human-approved submissions.",
    icon: ShieldCheck,
  },
] as const;

const MILESTONE_ONE_ITEMS = [
  "FastAPI modular monolith with versioned /api/v1 endpoints",
  "SQLAlchemy 2.x base & Alembic migrations configured for PostgreSQL",
  "React 19 + TypeScript (strict) + Vite + Tailwind CSS v4 shell",
  "TanStack Query live health and readiness verification",
] as const;

export function LandingPage() {
  return (
    <div className="space-y-10">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            Milestone 1 · Platform Foundation
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            ApplyAI — Evidence-Based AI Career Assistant
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Organize target roles across India and international markets, inspect transparent
            qualification gaps, tailor application documents without fabricated achievements, and
            track every stage of your job search.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/status"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700"
            >
              Inspect System Status
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="pillars-heading" className="grid gap-5 md:grid-cols-3">
        <h2 id="pillars-heading" className="sr-only">
          Core Product Principles
        </h2>
        {PILLARS.map(({ title, description, icon: Icon }) => (
          <article
            key={title}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-base font-semibold text-slate-900">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
          </article>
        ))}
      </section>

      <SystemStatusPanel />

      <section
        aria-labelledby="milestone-scope-heading"
        className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
      >
        <h2 id="milestone-scope-heading" className="text-base font-semibold text-slate-900">
          Active Milestone 1 Foundation Scope
        </h2>
        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {MILESTONE_ONE_ITEMS.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

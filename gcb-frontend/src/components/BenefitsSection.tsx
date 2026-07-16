"use client";

import { PageSection } from "./PageSection";

const benefits = [
  {
    title: "A clear starting point",
    body: "Transforms a confusing range of choices into a simple structure you can talk about with others.",
  },
  {
    title: "Built for conversation",
    body: "Results are written to support open discussion with counsellors, teachers, and family members.",
  },
  {
    title: "Ethical and youth‑centred",
    body: "No labels, no paywalls on essentials, and no selling of personal data.",
  },
];

export function BenefitsSection() {
  return (
    <PageSection className="mt-12">
      <div className="grid gap-8 md:grid-cols-[minmax(0,_0.9fr)_minmax(0,_1.1fr)] md:items-center">
        <div className="prose-panel p-6 sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
            Why Guided Careers Borneo?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-800 sm:text-base">
            Many young people feel unsure about their future because they do not
            have clear, structured guidance. Guided Careers Borneo offers a
            trusted framework, simple explanations, and a safe space to explore
            ideas before making decisions.
          </p>
          <p className="mt-3 text-xs text-slate-700">
            It is designed to complement, not replace, the support of trained
            counsellors and educators.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="card-surface flex flex-col gap-2 p-4 text-xs text-slate-200"
            >
              <h3 className="text-sm font-semibold text-slate-50">
                {benefit.title}
              </h3>
              <p className="leading-relaxed">{benefit.body}</p>
            </div>
          ))}
        </div>
      </div>
    </PageSection>
  );
}


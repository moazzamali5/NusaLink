"use client";

import { motion } from "framer-motion";
import { PageSection } from "./PageSection";

const riasecTypes = [
  {
    code: "R",
    label: "Realistic",
    description: "Practical, hands-on activities and working with tools or objects.",
  },
  {
    code: "I",
    label: "Investigative",
    description: "Problem‑solving, research, analysis, and understanding how things work.",
  },
  {
    code: "A",
    label: "Artistic",
    description: "Creativity, design, self‑expression, and open‑ended projects.",
  },
  {
    code: "S",
    label: "Social",
    description: "Helping, teaching, listening, and supporting other people.",
  },
  {
    code: "E",
    label: "Enterprising",
    description: "Leadership, persuasion, business ideas, and taking initiative.",
  },
  {
    code: "C",
    label: "Conventional",
    description: "Organisation, structure, data, and keeping things in order.",
  },
];

export function RiasecOverview() {
  return (
    <PageSection
      id="riasec"
      className="mt-12 rounded-3xl border border-white/10 bg-slate-950/70 px-6 py-10 section-grid sm:px-10 lg:px-14"
    >
      <div className="space-y-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
            The RIASEC model
          </p>
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            A simple way to describe your interests.
          </h2>
          <p className="text-sm text-slate-200 sm:text-base">
            The RIASEC model groups interests into six themes. Most people are a
            mix of several types rather than just one. Your combination can help
            you explore subjects, courses, and careers that feel more natural to
            you.
          </p>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {riasecTypes.map((type, index) => (
            <motion.div
              key={type.code}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.04, ease: "easeOut" }}
              className="card-surface flex flex-col gap-2 p-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-cyan-300 to-amber-200 text-xs font-bold text-slate-950">
                    {type.code}
                  </span>
                  <p className="text-sm font-semibold text-slate-50">
                    {type.label}
                  </p>
                </div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  Interests
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-200">
                {type.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </PageSection>
  );
}


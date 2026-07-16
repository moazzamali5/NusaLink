"use client";

import { PageSection } from "./PageSection";
import { motion } from "framer-motion";

const steps = [
  {
    title: "Complete or enter your RIASEC results",
    body: "Take a short questionnaire or input your Holland code from an existing RIASEC assessment.",
  },
  {
    title: "See your interest profile",
    body: "The platform highlights which RIASEC types fit you best and how they might combine.",
  },
  {
    title: "Understand what it means",
    body: "Simple explanations help you reflect on your strengths, preferences, and working style.",
  },
  {
    title: "Explore paths and options",
    body: "Browse example careers and education pathways that align with your interest themes.",
  },
  {
    title: "Reflect and discuss",
    body: "Use your results as a starting point for conversations with counsellors, teachers, and family.",
  },
];

export function HowItWorksTimeline() {
  return (
    <PageSection
      id="how-it-works"
      className="mt-12 rounded-3xl border border-white/10 bg-slate-950/80 px-6 py-10 sm:px-10 lg:px-14"
    >
      <div className="grid gap-8 md:grid-cols-[minmax(0,_0.9fr)_minmax(0,_1.1fr)] md:items-start">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-200">
            How it works
          </p>
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            A guided, reflective journey instead of a one‑click answer.
          </h2>
          <p className="text-sm text-slate-200 sm:text-base">
            Guided Careers Borneo is designed to support self‑discovery. Rather
            than telling you exactly what to do, the platform gives you a clear
            framework so you can explore options and make decisions with people
            you trust.
          </p>
        </div>

        <ol className="relative space-y-10 border-l border-slate-700/70 pl-8 sm:pl-10 md:pl-8 lg:pl-10">
          {steps.map((step, index) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: index * 0.05, ease: "easeOut" }}
              className="relative ml-0 pb-4 sm:pb-6"
            >
              <div className="absolute -left-[2.25rem] top-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-cyan-300/60 bg-slate-950 text-xs font-semibold text-cyan-200 shadow-[0_0_0_4px_rgba(8,47,73,0.7)] sm:-left-[2.75rem] sm:h-9 sm:w-9 md:-left-[2.25rem] lg:-left-[2.75rem]">
                {index + 1}
              </div>
              <div className="space-y-2 pl-0 sm:pl-1">
                <h3 className="font-heading text-base font-semibold leading-tight text-slate-50 sm:text-lg sm:leading-snug">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-200 sm:text-base sm:leading-relaxed">
                  {step.body}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </PageSection>
  );
}


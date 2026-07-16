"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CareerResults } from "./CareerResults";

type RiasecCode = "R" | "I" | "A" | "S" | "E" | "C";

const riasecOptions: {
  code: RiasecCode;
  label: string;
  description: string;
}[] = [
  {
    code: "R",
    label: "Realistic",
    description: "You enjoy practical, hands‑on tasks and working with tools or technology.",
  },
  {
    code: "I",
    label: "Investigative",
    description: "You are curious, like solving problems, and enjoy research or analysis.",
  },
  {
    code: "A",
    label: "Artistic",
    description: "You value creativity, design, and open‑ended projects with room for expression.",
  },
  {
    code: "S",
    label: "Social",
    description: "You like helping, teaching, listening, and supporting other people.",
  },
  {
    code: "E",
    label: "Enterprising",
    description: "You enjoy leading, persuading, and trying out business or project ideas.",
  },
  {
    code: "C",
    label: "Conventional",
    description: "You prefer structure, organisation, and working carefully with information or data.",
  },
];

export function RiasecForm() {
  const [selected, setSelected] = useState<RiasecCode[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function toggle(code: RiasecCode) {
    setSubmitted(false);
    setError(null);
    setSelected((prev) => {
      if (prev.includes(code)) {
        return prev.filter((c) => c !== code);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, code];
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (selected.length === 0) {
      setError("Select at least one type to view your reflection.");
      setSubmitted(false);
      return;
    }
    setError(null);
    setSubmitted(true);
  }

  const codeString = selected.join("");

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-3xl border border-cyan-300/40 bg-gradient-to-b from-sky-900/60 via-slate-950 to-slate-950 px-5 py-7 shadow-[0_28px_80px_rgba(15,23,42,0.95)] sm:px-8 sm:py-9 lg:px-10"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-baseline sm:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-cyan-200">
            RIASEC results form
          </p>
          <h1 className="font-heading text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
            Input your Holland code (select up to three types).
          </h1>
        </div>
        <div className="space-y-3 text-[11px] text-cyan-100/80 sm:max-w-xs">
          <p>
            If you already completed a RIASEC test, choose the letters that match
            your code. If not, select the types that feel most like you for now.
          </p>
          <div>
            <a
              href="https://openpsychometrics.org/tests/RIASEC/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-300/50 bg-cyan-900/40 px-4 py-2 text-xs font-semibold text-cyan-200 shadow-md shadow-cyan-500/20 transition-all hover:border-cyan-300 hover:bg-cyan-900/60 hover:shadow-lg hover:shadow-cyan-500/30 hover:-translate-y-0.5"
            >
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Take RIASEC Test
            </a>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {riasecOptions.map((option, index) => {
          const isActive = selected.includes(option.code);
          return (
            <motion.button
              key={option.code}
              type="button"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.04, ease: "easeOut" }}
              onClick={() => toggle(option.code)}
              className={`flex h-full flex-col items-start rounded-2xl border px-4 py-4 text-left text-xs transition-all ${
                isActive
                  ? "border-cyan-300 bg-cyan-900/60 shadow-lg shadow-cyan-500/40"
                  : "border-slate-600/70 bg-slate-950/80 hover:border-cyan-300/70 hover:bg-slate-900"
              }`}
              aria-pressed={isActive}
            >
              <div className="mb-2 flex items-center gap-2">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold ${
                    isActive
                      ? "bg-gradient-to-br from-cyan-300 to-amber-200 text-slate-950"
                      : "border border-slate-600/70 bg-slate-900 text-slate-100"
                  }`}
                >
                  {option.code}
                </span>
                <span className="text-sm font-semibold text-slate-50">
                  {option.label}
                </span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-200">
                {option.description}
              </p>
            </motion.button>
          );
        })}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1 text-xs text-cyan-100/90">
          <p>
            Tip: many people use a{" "}
            <span className="font-semibold">three‑letter code</span> (for
            example, <span className="font-mono">RIA</span> or{" "}
            <span className="font-mono">SEC</span>). Start with the types that
            describe you most strongly.
          </p>
          <p className="text-[11px] text-cyan-100/80">
            Your choices are not permanent labels; they simply open up options
            for reflection and conversation.
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          {error && (
            <p className="text-[11px] text-amber-200" role="alert">
              {error}
            </p>
          )}
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="inline-flex items-center justify-center rounded-full bg-cyan-300 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/50 transition hover:bg-cyan-200"
          >
            View reflection summary
          </motion.button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={
          submitted
            ? { opacity: 1, y: 0 }
            : { opacity: 0.7, y: 2 }
        }
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="mt-3 rounded-2xl border border-slate-600/80 bg-slate-950/90 p-4 text-xs text-slate-100"
        aria-live="polite"
      >
        {selected.length === 0 && (
          <p className="text-slate-300">
            Once you select at least one type and submit, you&apos;ll see your
            personality profile and matching careers.
          </p>
        )}
      </motion.div>

      {submitted && selected.length > 0 && (
        <CareerResults selectedCodes={selected} />
      )}
    </form>
  );
}


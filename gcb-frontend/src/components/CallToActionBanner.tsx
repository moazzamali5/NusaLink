"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function CallToActionBanner() {
  return (
    <section className="mt-12">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative overflow-hidden rounded-3xl border border-cyan-300/40 bg-gradient-to-r from-cyan-500 via-sky-500 to-amber-300 px-6 py-8 text-slate-950 shadow-[0_22px_60px_rgba(8,47,73,0.85)] sm:px-10 sm:py-9 lg:px-14"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.16),_transparent_55%)]" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em]">
              Ready when you are
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
              Take your next step toward a clearer future.
            </h2>
            <p className="mt-2 text-xs sm:text-sm">
              Start with a simple RIASEC‑based reflection and use your results
              to guide deeper conversations about studies and careers.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:items-end">
            <Link
              href="/riasec"
              className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-2.5 text-sm font-semibold text-cyan-100 shadow-lg shadow-slate-900/60 transition hover:-translate-y-0.5 hover:bg-slate-900/90"
            >
              Begin RIASEC reflection
            </Link>
            <p className="text-[11px] text-slate-900/80">
              No accounts, no labels – just a structured starting point.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}


"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/95 via-slate-950 to-slate-950 px-6 py-10 shadow-[0_25px_80px_rgba(15,23,42,0.9)] sm:px-10 sm:py-14 lg:px-14 lg:py-16">
      <div className="pointer-events-none absolute -left-24 -top-32 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 bottom-[-4rem] h-64 w-64 rounded-full bg-amber-300/25 blur-3xl" />

      <div className="relative grid gap-10 md:grid-cols-[minmax(0,_1.4fr)_minmax(0,_1fr)] md:items-center">
        <div className="space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-slate-900/80 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-cyan-200"
          >
            Guided Careers Borneo
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(16,185,129,0.4)]" />
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.05 }}
            className="font-heading text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl"
          >
            Find the{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-amber-200 bg-clip-text text-transparent">
              right path
            </span>{" "}
            for your future, starting today.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.12 }}
            className="max-w-xl text-pretty text-sm leading-relaxed text-slate-200 sm:text-base"
          >
            Guided Careers Borneo is an online career discovery platform that
            helps youths understand their interests using the RIASEC model, so
            they can explore study and career options with more clarity and
            confidence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.16 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Link
              href="/riasec"
              className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/40 transition hover:-translate-y-0.5 hover:bg-cyan-300"
            >
              Start your guided journey
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-full border border-slate-500/70 bg-slate-900/60 px-5 py-2.5 text-xs font-medium text-slate-100 shadow-sm transition hover:border-cyan-300/80 hover:bg-slate-900"
            >
              Learn how it works
            </Link>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.22 }}
            className="mt-4 grid gap-4 text-xs text-slate-300 sm:grid-cols-3"
          >
            <div className="space-y-1">
              <dt className="font-semibold text-slate-100">For young people</dt>
              <dd>Secondary, pre-university, and university students.</dd>
            </div>
            <div className="space-y-1">
              <dt className="font-semibold text-slate-100">
                Trusted framework
              </dt>
              <dd>Built around the research-backed RIASEC model.</dd>
            </div>
            <div className="space-y-1">
              <dt className="font-semibold text-slate-100">
                Human-centred
              </dt>
              <dd>
                Encourages reflection and conversation, not one-click answers.
              </dd>
            </div>
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
          className="relative flex justify-center md:justify-end"
          aria-hidden="true"
        >
          <div className="relative h-64 w-64 max-w-full md:h-72 md:w-72">
            <div className="card-surface absolute inset-0 overflow-hidden p-5">
              <div className="mb-3 flex items-center justify-between text-xs text-slate-300">
                <span className="font-medium text-amber-200">
                  Your RIASEC snapshot
                </span>
                <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] text-emerald-200">
                  Reflection first
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-[11px]">
                {["Realistic", "Investigative", "Artistic", "Social", "Enterprising", "Conventional"].map(
                  (type, index) => (
                    <motion.div
                      key={type}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.18 + index * 0.04,
                      }}
                      className="rounded-xl border border-slate-700/70 bg-slate-900/80 px-2 py-2"
                    >
                      <p className="text-[10px] font-semibold text-slate-100">
                        {type}
                      </p>
                      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-800">
                        <motion.div
                          initial={{ width: "0%" }}
                          animate={{ width: `${40 + index * 8}%` }}
                          transition={{
                            duration: 0.6,
                            ease: "easeOut",
                            delay: 0.24 + index * 0.05,
                          }}
                          className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-amber-200"
                        />
                      </div>
                    </motion.div>
                  ),
                )}
              </div>
              <div className="mt-4 rounded-2xl border border-slate-700/70 bg-slate-950/90 p-3 text-[11px] text-slate-200">
                Your profile is a combination of interests. Use it as a starting
                point for conversations with counsellors, teachers, and family.
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.24 }}
              className="pointer-events-none absolute -right-6 -bottom-8 hidden h-20 w-20 items-center justify-center rounded-full border border-cyan-300/40 bg-slate-950/90 shadow-xl shadow-cyan-500/30 md:flex"
            >
              <Image
                src="/images/GCB.png"
                alt="GCB emblem"
                width={56}
                height={56}
                className="rounded-full object-contain"
                unoptimized
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


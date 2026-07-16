"use client";

import { useState } from "react";

interface CareerCardProps {
  title: string;
  riasecCode: string;
  category: string;
  tasks: string[];
  index?: number;
}

export function CareerCard({
  title,
  riasecCode,
  category,
  tasks,
  index = 0,
}: CareerCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const categoryColors: Record<string, string> = {
    Realistic: "from-cyan-500/15 to-teal-600/10",
    Investigative: "from-blue-500/15 to-indigo-600/10",
    Artistic: "from-violet-500/15 to-purple-600/10",
    Social: "from-emerald-500/15 to-green-600/10",
    Enterprising: "from-amber-500/15 to-orange-600/10",
    Conventional: "from-sky-500/15 to-cyan-600/10",
  };

  const categoryBadgeColors: Record<string, string> = {
    Realistic: "bg-cyan-900/40 text-cyan-200 border-cyan-700/50 hover:bg-cyan-900/60",
    Investigative: "bg-blue-900/40 text-blue-200 border-blue-700/50 hover:bg-blue-900/60",
    Artistic: "bg-violet-900/40 text-violet-200 border-violet-700/50 hover:bg-violet-900/60",
    Social: "bg-emerald-900/40 text-emerald-200 border-emerald-700/50 hover:bg-emerald-900/60",
    Enterprising: "bg-amber-900/40 text-amber-200 border-amber-700/50 hover:bg-amber-900/60",
    Conventional: "bg-sky-900/40 text-sky-200 border-sky-700/50 hover:bg-sky-900/60",
  };

  return (
    <div
      onClick={() => setIsExpanded(!isExpanded)}
      className={`group relative overflow-hidden rounded-2xl border bg-gradient-to-br ${categoryColors[category] || 'from-slate-800/40 to-slate-900/40'} p-5 backdrop-blur transition-all cursor-pointer sm:p-6 ${
        isExpanded
          ? "border-cyan-400/50 hover:border-cyan-400/70 shadow-lg shadow-cyan-500/10"
          : "border-slate-700/50 hover:border-slate-600"
      }`}
    >
      <div className="relative z-10 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-2 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`inline-flex items-center justify-center rounded-full border px-3 py-1 text-xs font-semibold transition ${categoryBadgeColors[category]}`}>
                {riasecCode}
              </span>
              <span className="text-[10px] uppercase tracking-[0.15em] text-slate-400">
                {category}
              </span>
            </div>
            <h3 className="font-heading text-lg font-semibold tracking-tight text-slate-50 sm:text-xl">
              {title}
            </h3>
          </div>
          <div className={`flex-shrink-0 text-slate-400 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}>
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
            {isExpanded ? "All Responsibilities" : "Key Responsibilities"}
          </p>
          <ul className="space-y-2">
            {(isExpanded ? tasks : tasks.slice(0, 3)).map((task, i) => (
              <li key={i} className="flex gap-2 text-xs leading-relaxed text-slate-200">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-400/70" />
                <span>{task}</span>
              </li>
            ))}
          </ul>
          {!isExpanded && tasks.length > 3 && (
            <div className="pt-2 border-t border-slate-700/50">
              <p className="text-xs text-cyan-300 font-semibold flex items-center gap-1">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-300 text-[10px]">+</span>
                Click to expand and see {tasks.length - 3} more responsibilities
              </p>
            </div>
          )}
        </div>
      </div>

      <div className={`absolute inset-0 -z-0 bg-gradient-to-b from-transparent via-transparent to-slate-950/10 opacity-0 transition-opacity duration-300 ${isExpanded ? "opacity-100" : "group-hover:opacity-50"}`} />
    </div>
  );
}

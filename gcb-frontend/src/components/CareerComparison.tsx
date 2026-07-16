"use client";

import { useEffect, useState, useMemo } from "react";
import careersData from "@/data/careers.json";
import { fetchCareersFromDB } from "@/lib/firestoreHelpers";

interface Career {
  id: string;
  riasecCode: string;
  title: string;
  category: string;
  tasks: string[];
}

export function CareerComparison() {
  const [selectedCareers, setSelectedCareers] = useState<string[]>([]);
  const [careers, setCareers] = useState(careersData.careers);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCareers = async () => {
      try {
        const remoteCareers = await fetchCareersFromDB();
        if (remoteCareers && remoteCareers.length > 0) {
          setCareers(remoteCareers as any);
        }
      } catch (err) {
        console.warn("Could not load careers from Firestore, using local data.", err);
      } finally {
        setLoading(false);
      }
    };
    loadCareers();
  }, []);

  const handleToggleCareer = (careerId: string) => {
    if (selectedCareers.length >= 3 && !selectedCareers.includes(careerId)) {
      return; // Limit to 3 careers
    }
    setSelectedCareers((prev) =>
      prev.includes(careerId) ? prev.filter((id) => id !== careerId) : [...prev, careerId]
    );
  };

  const selectedCareerDetails = useMemo(() => {
    return careers.filter((c) => selectedCareers.includes(c.id));
  }, [careers, selectedCareers]);

  // Find overlapping responsibilities
  const overlappingTasks = useMemo(() => {
    if (selectedCareerDetails.length < 2) return [];

    const taskArrays = selectedCareerDetails.map((c) =>
      c.tasks.map((t) => t.toLowerCase())
    );

    return taskArrays[0].filter((task) =>
      taskArrays.every((arr) =>
        arr.some((t) => t.includes(task.split(" ").slice(0, 3).join(" ")))
      )
    );
  }, [selectedCareerDetails]);

  // Get common RIASEC codes
  const commonCodes = useMemo(() => {
    if (selectedCareerDetails.length < 2) return [];
    const codeSets = selectedCareerDetails.map((c) => new Set(c.riasecCode.split("")));
    const common = new Set(codeSets[0]);
    codeSets.slice(1).forEach((set) => {
      const intersection = new Set([...common].filter((x) => set.has(x)));
      common.clear();
      intersection.forEach((x) => common.add(x));
    });
    return Array.from(common);
  }, [selectedCareerDetails]);

  const categoryColors: Record<string, string> = {
    Realistic: "bg-cyan-900/40 text-cyan-200 border-cyan-700/50",
    Investigative: "bg-blue-900/40 text-blue-200 border-blue-700/50",
    Artistic: "bg-violet-900/40 text-violet-200 border-violet-700/50",
    Social: "bg-emerald-900/40 text-emerald-200 border-emerald-700/50",
    Enterprising: "bg-amber-900/40 text-amber-200 border-amber-700/50",
    Conventional: "bg-sky-900/40 text-sky-200 border-sky-700/50",
  };

  return (
    <div className="space-y-8">
      {/* Selection Interface */}
      <div className="rounded-lg border border-slate-700/50 bg-slate-800/30 p-6">
        <div className="mb-4 space-y-2">
          <h3 className="text-lg font-semibold text-slate-50">Compare Careers</h3>
          <p className="text-sm text-slate-300">
            Select up to 3 careers to compare side-by-side. See job responsibilities,
            RIASEC codes, and discover which careers align together.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            <p className="text-slate-300">Loading careers...</p>
          ) : (
            careers.map((career) => (
              <label
                key={career.id}
                className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-700/30 bg-slate-900/40 p-4 transition hover:border-slate-600 hover:bg-slate-900/60"
              >
                <input
                  type="checkbox"
                  checked={selectedCareers.includes(career.id)}
                  onChange={() => handleToggleCareer(career.id)}
                  disabled={
                    selectedCareers.length >= 3 && !selectedCareers.includes(career.id)
                  }
                  className="mt-1 h-5 w-5 accent-cyan-400/50"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-50">
                    {career.title}
                  </p>
                  <span
                    className={`inline-block rounded px-2 py-1 text-xs font-semibold mt-1 border ${
                      categoryColors[career.category]
                    }`}
                  >
                    {career.riasecCode}
                  </span>
                </div>
              </label>
            ))
          )}
        </div>
      </div>

      {/* Comparison View */}
      {selectedCareerDetails.length > 0 && (
        <div className="space-y-6">
          {/* Summary Stats */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div className="rounded-lg border border-cyan-700/50 bg-cyan-900/20 p-4">
              <p className="text-xs font-semibold uppercase text-cyan-300">
                Careers Selected
              </p>
              <p className="mt-2 text-3xl font-bold text-cyan-200">
                {selectedCareerDetails.length}
              </p>
            </div>
            {selectedCareerDetails.length > 1 && (
              <>
                <div className="rounded-lg border border-purple-700/50 bg-purple-900/20 p-4">
                  <p className="text-xs font-semibold uppercase text-purple-300">
                    Common RIASEC Codes
                  </p>
                  <p className="mt-2 text-3xl font-bold text-purple-200">
                    {commonCodes.join("")}
                  </p>
                </div>
                <div className="rounded-lg border border-green-700/50 bg-green-900/20 p-4">
                  <p className="text-xs font-semibold uppercase text-green-300">
                    Overlapping Tasks
                  </p>
                  <p className="mt-2 text-3xl font-bold text-green-200">
                    {overlappingTasks.length}
                  </p>
                </div>
                <div className="rounded-lg border border-orange-700/50 bg-orange-900/20 p-4">
                  <p className="text-xs font-semibold uppercase text-orange-300">
                    Total Unique Tasks
                  </p>
                  <p className="mt-2 text-3xl font-bold text-orange-200">
                    {new Set(
                      selectedCareerDetails.flatMap((c) =>
                        c.tasks.map((t) => t.toLowerCase())
                      )
                    ).size}
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Side-by-Side Comparison */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {selectedCareerDetails.map((career) => (
              <div
                key={career.id}
                className="rounded-lg border border-slate-700/50 bg-slate-900/40 p-6"
              >
                <div className="space-y-4">
                  {/* Career Header */}
                  <div>
                    <h3 className="text-lg font-bold text-slate-50">
                      {career.title}
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span
                        className={`rounded px-3 py-1 text-xs font-semibold border ${
                          categoryColors[career.category]
                        }`}
                      >
                        {career.category}
                      </span>
                      <span className="rounded bg-slate-700/50 px-3 py-1 text-xs font-semibold text-slate-300">
                        {career.riasecCode}
                      </span>
                    </div>
                  </div>

                  {/* RIASEC Breakdown */}
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      RIASEC Fit
                    </p>
                    <div className="mt-2 space-y-1">
                      {career.riasecCode.split("").map((code) => {
                        const riasecNames: Record<string, string> = {
                          R: "Realistic",
                          I: "Investigative",
                          A: "Artistic",
                          S: "Social",
                          E: "Enterprising",
                          C: "Conventional",
                        };
                        const isCommon = commonCodes.includes(code);
                        return (
                          <div
                            key={code}
                            className={`rounded px-2 py-1 text-xs font-semibold ${
                              isCommon
                                ? "bg-purple-800/60 text-purple-200"
                                : "bg-slate-700/30 text-slate-300"
                            }`}
                          >
                            {code} - {riasecNames[code]}
                            {isCommon && " ✓"}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Key Responsibilities */}
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Key Responsibilities ({career.tasks.length})
                    </p>
                    <ul className="mt-2 space-y-2">
                      {career.tasks.slice(0, 3).map((task, idx) => {
                        const isOverlapping = overlappingTasks.some((overlapped) =>
                          task.toLowerCase().includes(overlapped.split(" ")[0])
                        );
                        return (
                          <li
                            key={idx}
                            className={`text-xs leading-relaxed ${
                              isOverlapping
                                ? "rounded bg-purple-800/40 px-2 py-1 text-purple-100"
                                : "text-slate-300"
                            }`}
                          >
                            • {task.slice(0, 60)}...
                          </li>
                        );
                      })}
                      {career.tasks.length > 3 && (
                        <li className="text-xs text-slate-400">
                          + {career.tasks.length - 3} more responsibilities
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Insights - Only show if comparing 2+ careers */}
          {selectedCareerDetails.length > 1 && (
            <div className="space-y-4 rounded-lg border border-slate-700/50 bg-slate-900/40 p-6">
              <h3 className="text-lg font-semibold text-slate-50">Comparison Insights</h3>

              {/* Common RIASEC Codes */}
              {commonCodes.length > 0 && (
                <div>
                  <p className="text-sm font-semibold text-slate-300">
                    🎯 Personality Alignment
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    These careers share the following RIASEC interests:
                    <span className="ml-2 inline-block rounded bg-purple-800/40 px-2 py-1 font-semibold text-purple-200">
                      {commonCodes.join("+")}
                    </span>
                  </p>
                  <p className="mt-2 text-xs text-slate-400">
                    This means people interested in both{" "}
                    {commonCodes
                      .map((code) => {
                        const names: Record<string, string> = {
                          R: "practical/hands-on work",
                          I: "research/analysis",
                          A: "creativity/expression",
                          S: "helping others",
                          E: "leadership/persuasion",
                          C: "organization/detail",
                        };
                        return names[code];
                      })
                      .join(" and ")}{" "}
                    might find these careers fulfilling.
                  </p>
                </div>
              )}

              {/* Different Focuses */}
              {selectedCareerDetails.length > 1 && commonCodes.length < 2 && (
                <div>
                  <p className="text-sm font-semibold text-slate-300">
                    💡 Different Specializations
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    These careers appeal to different personality types. Someone might
                    choose based on which RIASEC code is most important to them.
                  </p>
                </div>
              )}

              {/* Task Overlap */}
              {overlappingTasks.length > 0 && (
                <div>
                  <p className="text-sm font-semibold text-slate-300">
                    🔄 Shared Responsibilities
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    {selectedCareerDetails.length} careers share at least{" "}
                    <span className="font-semibold text-purple-300">
                      {overlappingTasks.length} overlapping task themes
                    </span>
                    . These include planning, analysis, communication, and problem-solving
                    activities.
                  </p>
                </div>
              )}

              {/* Unique Characteristics */}
              {selectedCareerDetails.length > 1 && (
                <div>
                  <p className="text-sm font-semibold text-slate-300">
                    ⭐ Unique to Each Career
                  </p>
                  <ul className="mt-2 space-y-1">
                    {selectedCareerDetails.map((career) => (
                      <li key={career.id} className="text-sm text-slate-300">
                        <span className="font-semibold">{career.title}:</span> Specialized
                        in {career.category.toLowerCase()} work with unique technical
                        skills
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Empty State */}
          {selectedCareerDetails.length === 0 && (
            <div className="rounded-lg border border-dashed border-slate-700 bg-slate-900/20 p-12 text-center">
              <p className="text-sm text-slate-400">
                Select 2-3 careers above to see a side-by-side comparison
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

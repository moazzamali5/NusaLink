"use client";

import { useState, useMemo, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { PageSection } from "./PageSection";
import { CareerCard } from "./CareerCard";
import localCareersData from "@/data/careers.json";

export function CareersExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [careers, setCareers] = useState(localCareersData.careers);
  const [loading, setLoading] = useState(true);

  // Load career data from Firestore, fallback to local JSON
  useEffect(() => {
    const loadData = async () => {
      try {
        const snapshot = await getDocs(collection(db, "careers"));
        if (!snapshot.empty) {
          const fetched = snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
          setCareers(fetched as any);
        }
      } catch (error) {
        console.warn("Firestore careers fetch failed, using local data", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Get unique categories
  const categories = useMemo(() => {
    return Array.from(new Set(careers.map((c) => c.category))).sort();
  }, [careers]);

  // Filter careers based on category and search
  const filteredCareers = useMemo(() => {
    return careers.filter((career) => {
      const matchesCategory = !selectedCategory || career.category === selectedCategory;
      const matchesSearch =
        !searchQuery ||
        career.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        career.riasecCode.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [careers, selectedCategory, searchQuery]);

  const categoryColors: Record<string, string> = {
    Realistic: "bg-cyan-900/40 text-cyan-200 border-cyan-700/50 hover:bg-cyan-900/60",
    Investigative: "bg-blue-900/40 text-blue-200 border-blue-700/50 hover:bg-blue-900/60",
    Artistic: "bg-violet-900/40 text-violet-200 border-violet-700/50 hover:bg-violet-900/60",
    Social: "bg-emerald-900/40 text-emerald-200 border-emerald-700/50 hover:bg-emerald-900/60",
    Enterprising: "bg-amber-900/40 text-amber-200 border-amber-700/50 hover:bg-amber-900/60",
    Conventional: "bg-sky-900/40 text-sky-200 border-sky-700/50 hover:bg-sky-900/60",
  };

  return (
    <>
      <PageSection className="space-y-6">
        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search careers by title or RIASEC code..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-full border border-cyan-300/40 bg-slate-900/60 px-5 py-3 text-sm text-slate-50 placeholder-slate-400 outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-500/20"
          />
          <svg
            className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {/* Category Filter */}
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
            Filter by RIASEC type
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition border ${
                selectedCategory === null
                  ? "bg-cyan-500/30 text-cyan-200 border-cyan-400/60"
                  : "bg-slate-800/50 text-slate-200 border-slate-700/50 hover:border-slate-600"
              }`}
            >
              All Careers ({careers.length})
            </button>
            {categories.map((category) => {
              const count = careers.filter((c) => c.category === category).length;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition border ${
                    selectedCategory === category
                      ? categoryColors[category]
                      : "bg-slate-800/50 text-slate-200 border-slate-700/50 hover:border-slate-600"
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Count */}
        <p className="text-sm text-slate-400">
          {loading
            ? "Loading careers from database..."
            : `Showing ${filteredCareers.length} of ${careers.length} careers`}
        </p>

        {/* Career Grid */}
        {filteredCareers.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {filteredCareers.map((career, index) => (
              <CareerCard
                key={career.id}
                title={career.title}
                riasecCode={career.riasecCode}
                category={career.category}
                tasks={career.tasks}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-700/50 bg-slate-950/70 p-8 text-center">
            <p className="text-slate-300">
              No careers found matching your search. Try different keywords or clear your filters.
            </p>
          </div>
        )}
      </PageSection>

      {/* Info Section */}
      <PageSection className="rounded-2xl border border-cyan-300/30 bg-cyan-950/20 p-6 text-sm text-slate-200 sm:p-8">
        <div className="space-y-4">
          <h2 className="font-heading text-lg font-semibold text-cyan-200">
            How to use this explorer:
          </h2>
          <ul className="space-y-2 text-xs sm:text-sm">
            <li className="flex gap-3">
              <span className="text-cyan-400">→</span>
              <span>
                <strong>Search by title:</strong> Find specific jobs like "Electrician" or "Web Developer"
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-cyan-400">→</span>
              <span>
                <strong>Search by code:</strong> Use RIASEC codes (e.g., "RCE", "IA") to find careers matching your profile
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-cyan-400">→</span>
              <span>
                <strong>Filter by type:</strong> Explore careers grouped by interest category (Realistic, Investigative, etc.)
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-cyan-400">→</span>
              <span>
                <strong>Read responsibilities:</strong> See real job tasks to understand what each role involves daily
              </span>
            </li>
          </ul>
        </div>
      </PageSection>
    </>
  );
}

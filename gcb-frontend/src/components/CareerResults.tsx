"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CareerCard } from "./CareerCard";
import careersData from "@/data/careers.json";
import combosData from "@/data/riasecCombos.json";
import { fetchCareersFromDB, fetchCombosFromDB } from "@/lib/firestoreHelpers";

interface CareerResultsProps {
  selectedCodes: string[];
}

interface ComboInfo {
  title: string;
  description: string;
  traits: string[];
  workEnvironment: string;
}

type CombosType = Record<string, ComboInfo>;

export function CareerResults({ selectedCodes }: CareerResultsProps) {
  if (selectedCodes.length === 0) return null;

  const [careers, setCareers] = useState(careersData.careers);
  const [combos, setCombos] = useState<CombosType>(combosData.combos);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const remoteCareers = await fetchCareersFromDB();
        if (remoteCareers.length > 0) setCareers(remoteCareers as any);
      } catch (err) {
        console.warn("Error loading careers from Firestore", err);
      }

      try {
        const remoteCombos = await fetchCombosFromDB();
        if (Object.keys(remoteCombos).length > 0) setCombos(remoteCombos as CombosType);
      } catch (err) {
        console.warn("Error loading combos from Firestore", err);
      }

      setLoading(false);
    };

    loadData();
  }, []);

  const codeString = selectedCodes.join("");
  const comboInfo = combos[codeString];

  // Find matching careers - filter by first code primarily, then show related ones
  const matchingCareers = careers.filter((career) => {
    if (career.riasecCode.startsWith(selectedCodes[0])) return true;
    return selectedCodes.some((code) => career.riasecCode.includes(code));
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="mt-8 space-y-8 rounded-3xl border border-amber-300/30 bg-gradient-to-b from-amber-950/20 via-slate-950 to-slate-950 p-6 sm:p-8"
    >
      {/* Combo Description Section */}
      {comboInfo && (
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-amber-200">
              Your RIASEC Profile
            </p>
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              {comboInfo.title}
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3 rounded-2xl border border-slate-700/50 bg-slate-950/50 p-4">
              <p className="text-sm leading-relaxed text-slate-200">
                {comboInfo.description}
              </p>
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-300">
                  Your top traits:
                </p>
                <div className="flex flex-wrap gap-2">
                  {comboInfo.traits.map((trait: string) => (
                    <span
                      key={trait}
                      className="rounded-full bg-slate-800/80 px-3 py-1 text-xs font-medium text-amber-200 border border-amber-400/30"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-700/50 bg-slate-950/50 p-4">
              <p className="text-xs font-semibold text-slate-300 mb-2">
                Potential work environments:
              </p>
              <p className="text-sm leading-relaxed text-slate-200">
                {comboInfo.workEnvironment}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Career Suggestions Section */}
      <div className="space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-cyan-200">
            Matching Careers
          </p>
          <h3 className="mt-1 font-heading text-xl font-semibold text-slate-50">
            Explore {matchingCareers.length} careers that fit your profile
          </h3>
          <p className="mt-2 text-sm text-slate-300">
            These roles align with your {codeString} profile. Click to see details about responsibilities and daily tasks.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {matchingCareers.length > 0 ? (
            matchingCareers.map((career, index) => (
              <CareerCard
                key={career.id}
                title={career.title}
                riasecCode={career.riasecCode}
                category={career.category}
                tasks={career.tasks}
                index={index}
              />
            ))
          ) : (
            <div className="col-span-full rounded-xl border border-slate-700/50 bg-slate-950/50 p-4 text-center text-sm text-slate-300">
              No careers found for this combination yet. More careers coming soon!
            </div>
          )}
        </div>
      </div>

      {/* Next Steps */}
      <div className="rounded-2xl border border-cyan-300/30 bg-cyan-950/20 p-4">
        <p className="text-sm font-semibold text-cyan-200 mb-2">
          Next Steps:
        </p>
        <ul className="space-y-1 text-xs text-slate-200">
          <li>
            • Explore the careers above and note which ones interest you most
          </li>
          <li>
            • Research the skills and qualifications needed for your top choices
          </li>
          <li>
            • Discuss these results with a teacher, counsellor, or trusted adult
          </li>
          <li>
            • Consider how each career aligns with your personal goals and circumstances in Borneo
          </li>
        </ul>
      </div>
    </motion.div>
  );
}

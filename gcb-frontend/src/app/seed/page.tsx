"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { seedCareersToDB, seedRiasecCombosToDB, seedUsersToDB, setUserRole } from "@/lib/firestoreHelpers";
import {
  collection,
  setDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function SeedPage() {
  const [isSeeding, setIsSeeding] = useState(false);
  const [message, setMessage] = useState("");
  const { user } = useAuth();

  const handleSetAdmin = async () => {
    if (!user) {
      setMessage("❌ No user logged in");
      return;
    }

    try {
      setMessage("Setting user as admin...");
      await setUserRole(user.uid, "admin");

      // Log activity
      const activityRef = collection(db, "adminActivities");
      await setDoc(doc(activityRef), {
        action: "Set user as admin",
        details: `Set ${user.email} as admin`,
        timestamp: serverTimestamp(),
        adminEmail: user.email || "unknown"
      });

      setMessage("✅ User set as admin successfully! Refresh the page to update your role.");
    } catch (error) {
      console.error("Failed to set admin:", error);
      setMessage("❌ Failed to set admin role. Check console for details.");
    }
  };

  const handleSeedData = async () => {
    if (isSeeding) return;

    setIsSeeding(true);
    setMessage("Starting data seeding...");

    try {
      // Seed careers
      setMessage("Seeding careers...");
      await seedCareersToDB();
      setMessage("✅ Careers seeded successfully");

      // Seed RIASEC combos
      setMessage("Seeding RIASEC combos...");
      await seedRiasecCombosToDB();
      setMessage("✅ RIASEC combos seeded successfully");

      // Seed initial users (including admin)
      setMessage("Seeding users...");
      await seedUsersToDB();
      setMessage("✅ All data seeded successfully! You can now remove this page.");
    } catch (error) {
      console.error("Seeding failed:", error);
      setMessage("❌ Seeding failed. Check console for details.");
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-slate-900 rounded-lg p-6 border border-slate-700">
        <h1 className="text-xl font-bold text-slate-50 mb-4">Database Seeding</h1>
        <p className="text-slate-300 mb-6">
          Click the button below to seed all careers, RIASEC combos, and initial user data to Firestore.
          This should only be run once after deployment.
        </p>
        {message && (
          <div className="mb-4 p-3 rounded-lg bg-slate-800 border border-slate-600">
            <p className="text-sm text-slate-200">{message}</p>
          </div>
        )}
        <button
          onClick={handleSeedData}
          disabled={isSeeding}
          className="w-full bg-cyan-600 hover:bg-cyan-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition"
        >
          {isSeeding ? "Seeding..." : "Seed Database"}
        </button>
        <div className="mt-4">
          <button
            onClick={handleSetAdmin}
            disabled={!user}
            className="w-full bg-green-600 hover:bg-green-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition"
          >
            Set Current User as Admin
          </button>
        </div>
        <p className="text-xs text-slate-400 mt-4">
          Note: Remove this page from the codebase after seeding is complete.
        </p>
      </div>
    </div>
  );
}
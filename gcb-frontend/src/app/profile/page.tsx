"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { PageSection } from "@/components/PageSection";
import {
  collection,
  getDocs,
  query,
  where,
  orderBy,
  limit,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

interface UserActivity {
  id: string;
  action: string;
  details: string;
  timestamp: any;
}

interface SavedJob {
  id: string;
  title: string;
  category: string;
  savedAt: any;
}

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [activities, setActivities] = useState<UserActivity[]>([]);
  const [savedJobs, setSavedJobs] = useState<SavedJob[]>([]);
  const [activeTab, setActiveTab] = useState<"overview" | "activities" | "saved">("overview");

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login");
      return;
    }

    if (user) {
      loadUserData();
    }
  }, [user, loading, router]);

  const loadUserData = async () => {
    if (!user) return;

    try {
      // Load user activities
      const activitiesRef = collection(db, "userActivities");
      const activitiesQuery = query(
        activitiesRef,
        where("userId", "==", user.uid),
        orderBy("timestamp", "desc"),
        limit(20)
      );
      const activitiesSnapshot = await getDocs(activitiesQuery);
      const activitiesData = activitiesSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as UserActivity[];
      setActivities(activitiesData);

      // Load saved jobs (this would need a savedJobs collection)
      // For now, we'll show a placeholder
      setSavedJobs([]);
    } catch (error) {
      console.error("Error loading user data:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-slate-50">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <PageSection className="py-12">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-8"
          >
            {/* Profile Header */}
            <div className="rounded-2xl border border-slate-700/50 bg-slate-900/50 p-8">
              <div className="flex items-center gap-6">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-sky-500/20 text-3xl font-bold text-sky-100">
                  {user.email?.charAt(0).toUpperCase() || "U"}
                </div>
                <div className="space-y-2">
                  <h1 className="text-2xl font-bold text-slate-50">
                    Welcome back!
                  </h1>
                  <p className="text-slate-300">{user.email}</p>
                  <p className="text-sm text-slate-400">
                    Member since {new Date().toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex gap-1 rounded-lg border border-slate-700/50 bg-slate-900/30 p-1">
              {[
                { id: "overview", label: "Overview" },
                { id: "activities", label: "Activities" },
                { id: "saved", label: "Saved Jobs" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition ${
                    activeTab === tab.id
                      ? "bg-sky-500/20 text-sky-100"
                      : "text-slate-400 hover:text-slate-300"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="space-y-6">
              {activeTab === "overview" && (
                <div className="grid gap-6 md:grid-cols-2">
                  {/* Stats Cards */}
                  <div className="rounded-lg border border-slate-700/50 bg-slate-900/50 p-6">
                    <h3 className="text-lg font-semibold text-slate-50 mb-4">
                      Your Progress
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-slate-300">RIASEC Assessment</span>
                        <span className="text-green-400">Completed</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Career Exploration</span>
                        <span className="text-yellow-400">In Progress</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Saved Jobs</span>
                        <span className="text-slate-400">{savedJobs.length}</span>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-lg border border-slate-700/50 bg-slate-900/50 p-6">
                    <h3 className="text-lg font-semibold text-slate-50 mb-4">
                      Recent Activity
                    </h3>
                    <div className="space-y-3">
                      {activities.slice(0, 3).map((activity) => (
                        <div key={activity.id} className="text-sm">
                          <p className="text-slate-300">{activity.action}</p>
                          <p className="text-xs text-slate-500">
                            {activity.timestamp?.toDate?.()?.toLocaleDateString() || "Recent"}
                          </p>
                        </div>
                      ))}
                      {activities.length === 0 && (
                        <p className="text-slate-500">No recent activity</p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "activities" && (
                <div className="rounded-lg border border-slate-700/50 bg-slate-900/50 p-6">
                  <h3 className="text-lg font-semibold text-slate-50 mb-6">
                    Your Activities
                  </h3>
                  <div className="space-y-4">
                    {activities.map((activity) => (
                      <div
                        key={activity.id}
                        className="flex items-start gap-4 rounded-lg border border-slate-700/30 bg-slate-800/30 p-4"
                      >
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-500/20 text-sky-100">
                          📋
                        </div>
                        <div className="flex-1">
                          <p className="text-slate-50 font-medium">
                            {activity.action}
                          </p>
                          <p className="text-slate-300 text-sm">
                            {activity.details}
                          </p>
                          <p className="text-xs text-slate-500 mt-1">
                            {activity.timestamp?.toDate?.()?.toLocaleString() || "Unknown time"}
                          </p>
                        </div>
                      </div>
                    ))}
                    {activities.length === 0 && (
                      <div className="text-center py-8">
                        <p className="text-slate-400">No activities yet</p>
                        <p className="text-sm text-slate-500 mt-2">
                          Start exploring careers to see your activity here
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === "saved" && (
                <div className="rounded-lg border border-slate-700/50 bg-slate-900/50 p-6">
                  <h3 className="text-lg font-semibold text-slate-50 mb-6">
                    Saved Jobs
                  </h3>
                  <div className="space-y-4">
                    {savedJobs.map((job) => (
                      <div
                        key={job.id}
                        className="flex items-center gap-4 rounded-lg border border-slate-700/30 bg-slate-800/30 p-4"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-500/20 text-sky-100">
                          💼
                        </div>
                        <div className="flex-1">
                          <p className="text-slate-50 font-medium">{job.title}</p>
                          <p className="text-slate-400 text-sm">{job.category}</p>
                        </div>
                        <button className="text-slate-400 hover:text-red-400 transition">
                          Remove
                        </button>
                      </div>
                    ))}
                    {savedJobs.length === 0 && (
                      <div className="text-center py-8">
                        <p className="text-slate-400">No saved jobs yet</p>
                        <p className="text-sm text-slate-500 mt-2">
                          Save interesting careers to view them here later
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </PageSection>
    </div>
  );
}
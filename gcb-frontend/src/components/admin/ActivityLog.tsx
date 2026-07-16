"use client";

import React, { useState, useEffect } from "react";
import {
  collection,
  getDocs,
  query,
  orderBy,
  limit,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

interface Activity {
  id: string;
  action: string;
  details: string;
  timestamp: any;
  adminEmail: string;
}

interface Stats {
  totalCareers: number;
  totalUsers: number;
  totalFeedback: number;
  recentActivities: number;
}

interface ActivityLogProps {
  onStatsUpdate: (updater: (prev: Stats) => Stats) => void;
}

export function ActivityLog({ onStatsUpdate }: ActivityLogProps) {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    loadActivities();
  }, []);

  const loadActivities = async () => {
    try {
      const activitiesRef = collection(db, "adminActivities");
      const q = query(activitiesRef, orderBy("timestamp", "desc"), limit(100));
      const snapshot = await getDocs(q);
      const activitiesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Activity[];

      setActivities(activitiesData);
      onStatsUpdate(prev => ({ ...prev, recentActivities: activitiesData.length }));
    } catch (error) {
      console.error("Error loading activities:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredActivities = activities.filter(activity => {
    if (filter === "all") return true;
    return activity.action.toLowerCase().includes(filter.toLowerCase());
  });

  const getActionIcon = (action: string) => {
    if (action.includes("Added") || action.includes("Created")) return "➕";
    if (action.includes("Updated") || action.includes("Edited")) return "✏️";
    if (action.includes("Deleted") || action.includes("Removed")) return "🗑️";
    if (action.includes("Viewed")) return "👁️";
    if (action.includes("Changed")) return "🔄";
    return "📝";
  };

  const getActionColor = (action: string) => {
    if (action.includes("Deleted") || action.includes("Removed")) return "text-red-400";
    if (action.includes("Added") || action.includes("Created")) return "text-green-400";
    if (action.includes("Updated") || action.includes("Edited")) return "text-blue-400";
    return "text-slate-400";
  };

  if (loading) {
    return (
      <div className="p-6 text-center">
        <div className="text-slate-400">Loading activity log...</div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-50">Activity Log</h2>
        <div className="text-sm text-slate-400">
          Total Activities: {activities.length}
        </div>
      </div>

      {/* Filter */}
      <div className="mb-6">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-slate-50 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
        >
          <option value="all">All Activities</option>
          <option value="added">Additions</option>
          <option value="updated">Updates</option>
          <option value="deleted">Deletions</option>
          <option value="viewed">Views</option>
          <option value="changed">Role Changes</option>
        </select>
      </div>

      {/* Activities List */}
      <div className="space-y-3">
        {filteredActivities.map((activity) => (
          <div key={activity.id} className="bg-slate-800 rounded-lg p-4 border border-slate-700">
            <div className="flex items-start gap-3">
              <div className="text-xl mt-1">
                {getActionIcon(activity.action)}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className={`text-sm font-semibold ${getActionColor(activity.action)}`}>
                    {activity.action}
                  </h3>
                  <span className="text-xs text-slate-500">by {activity.adminEmail}</span>
                </div>
                <p className="text-sm text-slate-300 mb-2">
                  {activity.details}
                </p>
                <div className="text-xs text-slate-500">
                  {activity.timestamp?.toDate().toLocaleString()}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredActivities.length === 0 && (
        <div className="text-center py-8 text-slate-400">
          {filter === "all" ? "No activities found." : `No ${filter} activities found.`}
        </div>
      )}

      {/* Summary Stats */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700 text-center">
          <div className="text-2xl mb-1">➕</div>
          <div className="text-sm text-slate-400">Additions</div>
          <div className="text-lg font-bold text-green-400">
            {activities.filter(a => a.action.includes("Added")).length}
          </div>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700 text-center">
          <div className="text-2xl mb-1">✏️</div>
          <div className="text-sm text-slate-400">Updates</div>
          <div className="text-lg font-bold text-blue-400">
            {activities.filter(a => a.action.includes("Updated")).length}
          </div>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700 text-center">
          <div className="text-2xl mb-1">🗑️</div>
          <div className="text-sm text-slate-400">Deletions</div>
          <div className="text-lg font-bold text-red-400">
            {activities.filter(a => a.action.includes("Deleted")).length}
          </div>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700 text-center">
          <div className="text-2xl mb-1">👁️</div>
          <div className="text-sm text-slate-400">Views</div>
          <div className="text-lg font-bold text-slate-400">
            {activities.filter(a => a.action.includes("Viewed")).length}
          </div>
        </div>
      </div>
    </div>
  );
}
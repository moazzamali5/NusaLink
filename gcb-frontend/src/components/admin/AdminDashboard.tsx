"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { CareerManager } from "./CareerManager";
import { UserManager } from "./UserManager";
import { RiasecManager } from "./RiasecManager";
import { ActivityLog } from "./ActivityLog";
import { FeedbackManager } from "./FeedbackManager";

type TabType = "careers" | "users" | "riasec" | "feedback" | "activity";

export function AdminDashboard() {
  const { user, userRole } = useAuth();
  const [activeTab, setActiveTab] = useState<TabType>("careers");
  const [stats, setStats] = useState({
    totalCareers: 0,
    totalUsers: 0,
    totalFeedback: 0,
    recentActivities: 0,
  });

  const tabs = [
    { id: "careers" as TabType, label: "Careers", icon: "💼" },
    { id: "users" as TabType, label: "Users", icon: "👥" },
    { id: "riasec" as TabType, label: "RIASEC", icon: "🎯" },
    { id: "feedback" as TabType, label: "Feedback", icon: "💬" },
    { id: "activity" as TabType, label: "Activity Log", icon: "📋" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* Header */}
      <div className="border-b border-slate-800 bg-slate-900/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div>
              <h1 className="text-xl font-bold text-slate-50">Admin Dashboard</h1>
              <p className="text-sm text-slate-400">
                Welcome back, {user?.email} ({userRole})
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-xs text-slate-400">Last login</p>
                <p className="text-sm text-slate-300">
                  {new Date().toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="text-2xl">💼</div>
              <div>
                <p className="text-sm text-slate-400">Careers</p>
                <p className="text-xl font-bold text-slate-50">{stats.totalCareers}</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="text-2xl">👥</div>
              <div>
                <p className="text-sm text-slate-400">Users</p>
                <p className="text-xl font-bold text-slate-50">{stats.totalUsers}</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="text-2xl">💬</div>
              <div>
                <p className="text-sm text-slate-400">Feedback</p>
                <p className="text-xl font-bold text-slate-50">{stats.totalFeedback}</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="text-2xl">📋</div>
              <div>
                <p className="text-sm text-slate-400">Activities</p>
                <p className="text-xl font-bold text-slate-50">{stats.recentActivities}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-6 border-b border-slate-800 pb-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === tab.id
                  ? "bg-cyan-600 text-slate-50"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="bg-slate-900/30 rounded-lg border border-slate-700 min-h-[600px]">
          {activeTab === "careers" && <CareerManager onStatsUpdate={setStats} />}
          {activeTab === "users" && <UserManager onStatsUpdate={setStats} />}
          {activeTab === "riasec" && <RiasecManager />}
          {activeTab === "feedback" && <FeedbackManager onStatsUpdate={setStats} />}
          {activeTab === "activity" && <ActivityLog onStatsUpdate={setStats} />}
        </div>
      </div>
    </div>
  );
}
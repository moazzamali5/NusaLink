"use client";

import React, { useState, useEffect } from "react";
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

interface Feedback {
  id: string;
  userId: string;
  userEmail: string;
  type: string;
  subject: string;
  message: string;
  status: "new" | "read" | "responded" | "closed";
  createdAt: any;
  updatedAt?: any;
}

interface Stats {
  totalCareers: number;
  totalUsers: number;
  totalFeedback: number;
  recentActivities: number;
}

interface FeedbackManagerProps {
  onStatsUpdate: (updater: (prev: Stats) => Stats) => void;
}

export function FeedbackManager({ onStatsUpdate }: FeedbackManagerProps) {
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  useEffect(() => {
    loadFeedback();
  }, []);

  const loadFeedback = async () => {
    try {
      const feedbackRef = collection(db, "feedback");
      const q = query(feedbackRef, orderBy("createdAt", "desc"));
      const snapshot = await getDocs(q);
      const feedbackData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Feedback[];

      setFeedback(feedbackData);
      onStatsUpdate(prev => ({ ...prev, totalFeedback: feedbackData.length }));
    } catch (error) {
      console.error("Error loading feedback:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (feedbackId: string, newStatus: string) => {
    try {
      const feedbackRef = doc(db, "feedback", feedbackId);
      await updateDoc(feedbackRef, {
        status: newStatus,
        updatedAt: serverTimestamp(),
      });

      loadFeedback();
    } catch (error) {
      console.error("Error updating feedback status:", error);
      alert("Error updating feedback status. Please try again.");
    }
  };

  const handleDeleteFeedback = async (feedbackId: string) => {
    if (!confirm("Are you sure you want to delete this feedback? This action cannot be undone.")) {
      return;
    }

    try {
      await deleteDoc(doc(db, "feedback", feedbackId));
      loadFeedback();
    } catch (error) {
      console.error("Error deleting feedback:", error);
      alert("Error deleting feedback. Please try again.");
    }
  };

  const filteredFeedback = feedback.filter(item => {
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    const matchesType = typeFilter === "all" || item.type === typeFilter;
    return matchesStatus && matchesType;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new": return "bg-red-900/50 text-red-200 border-red-700";
      case "read": return "bg-blue-900/50 text-blue-200 border-blue-700";
      case "responded": return "bg-green-900/50 text-green-200 border-green-700";
      case "closed": return "bg-slate-900/50 text-slate-200 border-slate-700";
      default: return "bg-slate-900/50 text-slate-200 border-slate-700";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "bug": return "🐛";
      case "feature": return "💡";
      case "general": return "💬";
      case "complaint": return "😞";
      case "praise": return "👍";
      default: return "📝";
    }
  };

  if (loading) {
    return (
      <div className="p-6 text-center">
        <div className="text-slate-400">Loading feedback...</div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-50">User Feedback</h2>
        <div className="text-sm text-slate-400">
          Total Feedback: {feedback.length}
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-4 mb-6">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-slate-50 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
        >
          <option value="all">All Status</option>
          <option value="new">New</option>
          <option value="read">Read</option>
          <option value="responded">Responded</option>
          <option value="closed">Closed</option>
        </select>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-slate-50 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
        >
          <option value="all">All Types</option>
          <option value="bug">Bug Report</option>
          <option value="feature">Feature Request</option>
          <option value="general">General</option>
          <option value="complaint">Complaint</option>
          <option value="praise">Praise</option>
        </select>
      </div>

      {/* Feedback List */}
      <div className="space-y-4">
        {filteredFeedback.map((item) => (
          <div key={item.id} className="bg-slate-800 rounded-lg p-4 border border-slate-700">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="text-xl">{getTypeIcon(item.type)}</div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-50">{item.subject}</h3>
                  <p className="text-sm text-slate-400">from {item.userEmail}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-1 rounded text-xs font-medium border ${getStatusColor(item.status)}`}>
                  {item.status}
                </span>
                <select
                  value={item.status}
                  onChange={(e) => handleStatusChange(item.id, e.target.value)}
                  className="px-2 py-1 bg-slate-700 border border-slate-600 rounded text-xs text-slate-50 focus:border-cyan-500"
                >
                  <option value="new">New</option>
                  <option value="read">Read</option>
                  <option value="responded">Responded</option>
                  <option value="closed">Closed</option>
                </select>
                <button
                  onClick={() => handleDeleteFeedback(item.id)}
                  className="px-2 py-1 bg-red-600 hover:bg-red-700 text-white text-xs rounded"
                >
                  Delete
                </button>
              </div>
            </div>

            <div className="bg-slate-900/50 rounded p-3 mb-3">
              <p className="text-sm text-slate-300 whitespace-pre-wrap">{item.message}</p>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Type: {item.type}</span>
              <span>
                {item.createdAt?.toDate().toLocaleString()}
                {item.updatedAt && ` (updated: ${item.updatedAt.toDate().toLocaleString()})`}
              </span>
            </div>
          </div>
        ))}
      </div>

      {filteredFeedback.length === 0 && (
        <div className="text-center py-8 text-slate-400">
          No feedback found matching your filters.
        </div>
      )}

      {/* Stats */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700 text-center">
          <div className="text-2xl mb-1">🆕</div>
          <div className="text-sm text-slate-400">New</div>
          <div className="text-lg font-bold text-red-400">
            {feedback.filter(f => f.status === "new").length}
          </div>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700 text-center">
          <div className="text-2xl mb-1">👁️</div>
          <div className="text-sm text-slate-400">Read</div>
          <div className="text-lg font-bold text-blue-400">
            {feedback.filter(f => f.status === "read").length}
          </div>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700 text-center">
          <div className="text-2xl mb-1">✅</div>
          <div className="text-sm text-slate-400">Responded</div>
          <div className="text-lg font-bold text-green-400">
            {feedback.filter(f => f.status === "responded").length}
          </div>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700 text-center">
          <div className="text-2xl mb-1">📊</div>
          <div className="text-sm text-slate-400">Total</div>
          <div className="text-lg font-bold text-slate-400">
            {feedback.length}
          </div>
        </div>
      </div>
    </div>
  );
}
"use client";

import React, { useState, useEffect } from "react";
import {
  collection,
  getDocs,
  doc,
  setDoc,
  deleteDoc,
  updateDoc,
  serverTimestamp,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

interface Career {
  id: string;
  riasecCode: string;
  title: string;
  category: string;
  tasks: string[];
  createdAt?: any;
  updatedAt?: any;
}

interface Stats {
  totalCareers: number;
  totalUsers: number;
  totalFeedback: number;
  recentActivities: number;
}

interface CareerManagerProps {
  onStatsUpdate: (updater: (prev: Stats) => Stats) => void;
}

export function CareerManager({ onStatsUpdate }: CareerManagerProps) {
  const [careers, setCareers] = useState<Career[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingCareer, setEditingCareer] = useState<Career | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["Realistic", "Investigative", "Artistic", "Social", "Enterprising", "Conventional"];

  useEffect(() => {
    loadCareers();
  }, []);

  const loadCareers = async () => {
    try {
      console.log("Loading careers from Firestore...");
      const careersRef = collection(db, "careers");
      const q = query(careersRef, orderBy("id")); // Changed ordering to use 'id' field
      const snapshot = await getDocs(q);
      console.log("Firestore snapshot:", snapshot);

      const careersData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Career[];

      console.log("Parsed careers data:", careersData);

      if (careersData.length === 0) {
        console.warn("No careers found in Firestore. Check if the 'careers' collection exists and contains documents.");
      }

      setCareers(careersData);
      onStatsUpdate(prev => ({ ...prev, totalCareers: careersData.length }));

      // Log activity
      await logActivity("Viewed careers list", `Loaded ${careersData.length} careers`);
    } catch (error) {
      console.error("Error loading careers:", error);
    } finally {
      setLoading(false);
    }
  };

  const logActivity = async (action: string, details: string) => {
    try {
      const activityRef = collection(db, "adminActivities");
      await setDoc(doc(activityRef), {
        action,
        details,
        timestamp: serverTimestamp(),
        adminEmail: "current-admin@example.com" // Replace with actual admin email
      });
    } catch (error) {
      console.error("Error logging activity:", error);
    }
  };

  const handleSaveCareer = async (careerData: Partial<Career>) => {
    try {
      const careerId = careerData.id || `career_${Date.now()}`;
      const careerRef = doc(db, "careers", careerId);

      const data = {
        ...careerData,
        id: careerId,
        updatedAt: serverTimestamp(),
        ...(editingCareer ? {} : { createdAt: serverTimestamp() })
      };

      await setDoc(careerRef, data, { merge: true });

      await logActivity(
        editingCareer ? "Updated career" : "Added new career",
        `${careerData.title} (${careerData.riasecCode})`
      );

      setEditingCareer(null);
      setShowAddForm(false);
      loadCareers();
    } catch (error) {
      console.error("Error saving career:", error);
      alert("Error saving career. Please try again.");
    }
  };

  const handleDeleteCareer = async (careerId: string) => {
    try {
      const career = careers.find(c => c.id === careerId);
      await deleteDoc(doc(db, "careers", careerId));

      await logActivity("Deleted career", `${career?.title} (${career?.riasecCode})`);

      setDeleteConfirm(null);
      loadCareers();
    } catch (error) {
      console.error("Error deleting career:", error);
      alert("Error deleting career. Please try again.");
    }
  };

  const filteredCareers = careers.filter(career =>
    career.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    career.riasecCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
    career.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="p-6 text-center">
        <div className="text-slate-400">Loading careers...</div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-50">Career Management</h2>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
        >
          + Add Career
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search careers by title, RIASEC code, or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-slate-50 placeholder-slate-400 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
        />
      </div>

      {/* Careers List */}
      <div className="space-y-4">
        {filteredCareers.map((career) => (
          <div key={career.id} className="bg-slate-800 rounded-lg p-4 border border-slate-700">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-slate-50">{career.title}</h3>
                  <span className="px-2 py-1 bg-cyan-900/50 text-cyan-200 rounded text-xs font-medium">
                    {career.riasecCode}
                  </span>
                  <span className="px-2 py-1 bg-slate-700 text-slate-300 rounded text-xs">
                    {career.category}
                  </span>
                </div>
                <div className="text-sm text-slate-400 mb-3">
                  {career.tasks.length} responsibilities • ID: {career.id}
                </div>
                <div className="space-y-1">
                  {career.tasks.slice(0, 2).map((task, idx) => (
                    <p key={idx} className="text-sm text-slate-300">• {task}</p>
                  ))}
                  {career.tasks.length > 2 && (
                    <p className="text-sm text-slate-500">...and {career.tasks.length - 2} more</p>
                  )}
                </div>
              </div>
              <div className="flex gap-2 ml-4">
                <button
                  onClick={() => setEditingCareer(career)}
                  className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => setDeleteConfirm(career.id)}
                  className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-sm rounded transition"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Form Modal */}
      {(showAddForm || editingCareer) && (
        <CareerForm
          career={editingCareer}
          onSave={handleSaveCareer}
          onCancel={() => {
            setShowAddForm(false);
            setEditingCareer(null);
          }}
          categories={categories}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <DeleteConfirmModal
          career={careers.find(c => c.id === deleteConfirm)!}
          onConfirm={() => handleDeleteCareer(deleteConfirm)}
          onCancel={() => setDeleteConfirm(null)}
        />
      )}
    </div>
  );
}

function CareerForm({ career, onSave, onCancel, categories }: {
  career: Career | null;
  onSave: (data: Partial<Career>) => void;
  onCancel: () => void;
  categories: string[];
}) {
  const [formData, setFormData] = useState({
    title: career?.title || "",
    riasecCode: career?.riasecCode || "",
    category: career?.category || "",
    tasks: career?.tasks || [""],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.riasecCode || !formData.category) {
      alert("Please fill in all required fields");
      return;
    }
    onSave({
      ...formData,
      id: career?.id,
      tasks: formData.tasks.filter(task => task.trim() !== ""),
    });
  };

  const addTask = () => {
    setFormData(prev => ({ ...prev, tasks: [...prev.tasks, ""] }));
  };

  const updateTask = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      tasks: prev.tasks.map((task, i) => i === index ? value : task)
    }));
  };

  const removeTask = (index: number) => {
    setFormData(prev => ({
      ...prev,
      tasks: prev.tasks.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-slate-900 rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-slate-700">
        <h3 className="text-xl font-bold text-slate-50 mb-4">
          {career ? "Edit Career" : "Add New Career"}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">
                Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded text-slate-50 focus:border-cyan-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">
                RIASEC Code *
              </label>
              <input
                type="text"
                value={formData.riasecCode}
                onChange={(e) => setFormData(prev => ({ ...prev, riasecCode: e.target.value.toUpperCase() }))}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded text-slate-50 focus:border-cyan-500"
                placeholder="e.g., RC, RCE, IA"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Category *
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
              className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded text-slate-50 focus:border-cyan-500"
              required
            >
              <option value="">Select category</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-slate-300">
                Job Responsibilities *
              </label>
              <button
                type="button"
                onClick={addTask}
                className="text-cyan-400 hover:text-cyan-300 text-sm"
              >
                + Add Task
              </button>
            </div>
            <div className="space-y-2">
              {formData.tasks.map((task, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={task}
                    onChange={(e) => updateTask(index, e.target.value)}
                    placeholder={`Task ${index + 1}`}
                    className="flex-1 px-3 py-2 bg-slate-800 border border-slate-600 rounded text-slate-50 focus:border-cyan-500"
                  />
                  {formData.tasks.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeTask(index)}
                      className="px-3 py-2 bg-red-600 hover:bg-red-700 text-white rounded text-sm"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-cyan-600 hover:bg-cyan-700 text-white py-2 rounded font-medium transition"
            >
              {career ? "Update Career" : "Add Career"}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function DeleteConfirmModal({ career, onConfirm, onCancel }: {
  career: Career;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-slate-900 rounded-lg p-6 w-full max-w-md border border-slate-700">
        <h3 className="text-xl font-bold text-slate-50 mb-4">Confirm Deletion</h3>
        <p className="text-slate-300 mb-6">
          Are you sure you want to delete the career <strong>"{career.title}"</strong>?
          This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <button
            onClick={onConfirm}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded font-medium transition"
          >
            Delete Career
          </button>
          <button
            onClick={onCancel}
            className="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
"use client";

import { useState, useEffect } from "react";
import {
  collection,
  getDocs,
  doc,
  setDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

interface RiasecCombo {
  id: string;
  code: string;
  title: string;
  description: string;
  traits: string[];
  careers: string[];
}

export function RiasecManager() {
  const [combos, setCombos] = useState<RiasecCombo[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingCombo, setEditingCombo] = useState<RiasecCombo | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    loadCombos();
  }, []);

  const loadCombos = async () => {
    try {
      const combosRef = collection(db, "riasecCombos");
      const snapshot = await getDocs(combosRef);
      const combosData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as RiasecCombo[];

      setCombos(combosData);
    } catch (error) {
      console.error("Error loading RIASEC combos:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveCombo = async (comboData: Partial<RiasecCombo>) => {
    try {
      const comboRef = doc(db, "riasecCombos", comboData.code || "");

      const data = {
        ...comboData,
        updatedAt: serverTimestamp(),
        ...(editingCombo ? {} : { createdAt: serverTimestamp() })
      };

      await setDoc(comboRef, data, { merge: true });

      setEditingCombo(null);
      setShowAddForm(false);
      loadCombos();
    } catch (error) {
      console.error("Error saving RIASEC combo:", error);
      alert("Error saving RIASEC combo. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="p-6 text-center">
        <div className="text-slate-400">Loading RIASEC combinations...</div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-50">RIASEC Combinations</h2>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
        >
          + Add Combination
        </button>
      </div>

      {/* RIASEC Combos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {combos.map((combo) => (
          <div key={combo.id} className="bg-slate-800 rounded-lg p-4 border border-slate-700">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-lg font-semibold text-slate-50">{combo.code}</h3>
                <p className="text-sm text-slate-400">{combo.title}</p>
              </div>
              <button
                onClick={() => setEditingCombo(combo)}
                className="text-cyan-400 hover:text-cyan-300 text-sm"
              >
                Edit
              </button>
            </div>

            <p className="text-sm text-slate-300 mb-3">{combo.description}</p>

            <div className="space-y-2">
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                  Key Traits
                </p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {combo.traits.map((trait, idx) => (
                    <span key={idx} className="px-2 py-1 bg-slate-700 text-slate-300 rounded text-xs">
                      {trait}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                  Sample Careers ({combo.careers.length})
                </p>
                <div className="text-xs text-slate-300 mt-1">
                  {combo.careers.slice(0, 3).join(", ")}
                  {combo.careers.length > 3 && ` ...and ${combo.careers.length - 3} more`}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Form Modal */}
      {(showAddForm || editingCombo) && (
        <RiasecForm
          combo={editingCombo}
          onSave={handleSaveCombo}
          onCancel={() => {
            setShowAddForm(false);
            setEditingCombo(null);
          }}
        />
      )}
    </div>
  );
}

function RiasecForm({ combo, onSave, onCancel }: {
  combo: RiasecCombo | null;
  onSave: (data: Partial<RiasecCombo>) => void;
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState({
    code: combo?.code || "",
    title: combo?.title || "",
    description: combo?.description || "",
    traits: combo?.traits || [""],
    careers: combo?.careers || [""],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.code || !formData.title || !formData.description) {
      alert("Please fill in all required fields");
      return;
    }
    onSave({
      ...formData,
      traits: formData.traits.filter(trait => trait.trim() !== ""),
      careers: formData.careers.filter(career => career.trim() !== ""),
    });
  };

  const addItem = (field: 'traits' | 'careers') => {
    setFormData(prev => ({ ...prev, [field]: [...prev[field], ""] }));
  };

  const updateItem = (field: 'traits' | 'careers', index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item)
    }));
  };

  const removeItem = (field: 'traits' | 'careers', index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-slate-900 rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-slate-700">
        <h3 className="text-xl font-bold text-slate-50 mb-4">
          {combo ? "Edit RIASEC Combination" : "Add RIASEC Combination"}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">
                Code *
              </label>
              <input
                type="text"
                value={formData.code}
                onChange={(e) => setFormData(prev => ({ ...prev, code: e.target.value.toUpperCase() }))}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded text-slate-50 focus:border-cyan-500"
                placeholder="e.g., RC, RCE, IA"
                required
                disabled={!!combo} // Can't change code once created
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">
                Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded text-slate-50 focus:border-cyan-500"
                placeholder="e.g., Realistic-Conventional"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded text-slate-50 focus:border-cyan-500 h-20 resize-none"
              placeholder="Describe this personality combination..."
              required
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-slate-300">
                Key Traits
              </label>
              <button
                type="button"
                onClick={() => addItem('traits')}
                className="text-cyan-400 hover:text-cyan-300 text-sm"
              >
                + Add Trait
              </button>
            </div>
            <div className="space-y-2">
              {formData.traits.map((trait, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={trait}
                    onChange={(e) => updateItem('traits', index, e.target.value)}
                    placeholder={`Trait ${index + 1}`}
                    className="flex-1 px-3 py-2 bg-slate-800 border border-slate-600 rounded text-slate-50 focus:border-cyan-500"
                  />
                  {formData.traits.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeItem('traits', index)}
                      className="px-3 py-2 bg-red-600 hover:bg-red-700 text-white rounded text-sm"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-slate-300">
                Sample Careers
              </label>
              <button
                type="button"
                onClick={() => addItem('careers')}
                className="text-cyan-400 hover:text-cyan-300 text-sm"
              >
                + Add Career
              </button>
            </div>
            <div className="space-y-2">
              {formData.careers.map((career, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={career}
                    onChange={(e) => updateItem('careers', index, e.target.value)}
                    placeholder={`Career ${index + 1}`}
                    className="flex-1 px-3 py-2 bg-slate-800 border border-slate-600 rounded text-slate-50 focus:border-cyan-500"
                  />
                  {formData.careers.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeItem('careers', index)}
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
              {combo ? "Update Combination" : "Add Combination"}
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
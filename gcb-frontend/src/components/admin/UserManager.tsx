"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  setDoc,
  serverTimestamp,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

interface User {
  id: string;
  email: string;
  role: string;
  createdAt?: any;
  lastLogin?: any;
}

interface Stats {
  totalCareers: number;
  totalUsers: number;
  totalFeedback: number;
  recentActivities: number;
}

interface UserManagerProps {
  onStatsUpdate: (updater: (prev: Stats) => Stats) => void;
}

export function UserManager({ onStatsUpdate }: UserManagerProps) {
  const { user, userRole } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const usersRef = collection(db, "users");
      const q = query(usersRef, orderBy("createdAt", "desc"));
      const snapshot = await getDocs(q);
      const usersData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as User[];

      setUsers(usersData);
      onStatsUpdate(prev => ({ ...prev, totalUsers: usersData.length }));

      // Log activity
      await logActivity("Viewed users list", `Loaded ${usersData.length} users`);
    } catch (error) {
      console.error("Error loading users:", error);
    } finally {
      setLoading(false);
    }
  };

  const logActivity = async (action: string, details: string) => {
    try {
      const activityRef = collection(db, "adminActivities");
      console.log("Logging activity for user:", user?.email);
      await setDoc(doc(activityRef), {
        action,
        details,
        timestamp: serverTimestamp(),
        adminEmail: user?.email || "unknown"
      });
    } catch (error) {
      console.error("Error logging activity:", error);
    }
  };

  const handleRoleChange = async (userId: string, newRole: string, userEmail: string) => {
    // Only superadmin can change roles
    if (userRole !== "superadmin") {
      alert("Only the super administrator can change user roles.");
      return;
    }

    // Cannot change superadmin's role
    if (userEmail === "moazzamaligujjar5@gmail.com") {
      alert("Cannot modify the super administrator's role.");
      return;
    }

    try {
      const userRef = doc(db, "users", userId);
      await updateDoc(userRef, {
        role: newRole,
        updatedAt: serverTimestamp(),
      });

      await logActivity("Changed user role", `${userEmail} → ${newRole}`);

      loadUsers();
      alert(`User role updated to ${newRole}`);
    } catch (error) {
      console.error("Error updating user role:", error);
      alert("Error updating user role. Please try again.");
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "superadmin": return "bg-purple-900/50 text-purple-200 border-purple-700";
      case "admin": return "bg-blue-900/50 text-blue-200 border-blue-700";
      case "user": return "bg-slate-900/50 text-slate-200 border-slate-700";
      default: return "bg-slate-900/50 text-slate-200 border-slate-700";
    }
  };

  if (loading) {
    return (
      <div className="p-6 text-center">
        <div className="text-slate-400">Loading users...</div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-50">User Management</h2>
        <div className="text-sm text-slate-400">
          Total Users: {users.length}
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-4 mb-6">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search users by email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-slate-50 placeholder-slate-400 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-slate-50 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
        >
          <option value="all">All Roles</option>
          <option value="superadmin">Super Admin</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
        </select>
      </div>

      {/* Users List */}
      <div className="space-y-4">
        {filteredUsers.map((userData) => (
          <div key={userData.id} className="bg-slate-800 rounded-lg p-4 border border-slate-700">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-slate-50">{userData.email}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getRoleBadgeColor(userData.role)}`}>
                    {userData.role}
                  </span>
                  {userData.email === "moazzamaligujjar5@gmail.com" && (
                    <span className="px-2 py-1 bg-yellow-900/50 text-yellow-200 rounded text-xs font-medium border border-yellow-700">
                      Owner
                    </span>
                  )}
                </div>
                <div className="text-sm text-slate-400">
                  User ID: {userData.id}
                  {userData.createdAt && (
                    <span className="ml-4">
                      Joined: {userData.createdAt.toDate().toLocaleDateString()}
                    </span>
                  )}
                  {userData.lastLogin && (
                    <span className="ml-4">
                      Last Login: {userData.lastLogin.toDate().toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>

              {/* Role Management - Only for superadmin */}
              {userRole === "superadmin" && userData.email !== "moazzamaligujjar5@gmail.com" && (
                <div className="flex gap-2">
                  <select
                    value={userData.role}
                    onChange={(e) => handleRoleChange(userData.id, e.target.value, userData.email)}
                    className="px-3 py-1 bg-slate-700 border border-slate-600 rounded text-sm text-slate-50 focus:border-cyan-500"
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              )}

              {/* Current user indicator */}
              {userData.email === user?.email && (
                <div className="text-xs text-cyan-400 font-medium">
                  (You)
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <div className="text-center py-8 text-slate-400">
          No users found matching your search criteria.
        </div>
      )}

      {/* Info Panel */}
      <div className="mt-8 bg-slate-800/50 rounded-lg p-4 border border-slate-700">
        <h3 className="text-sm font-semibold text-slate-300 mb-2">User Management Rules</h3>
        <ul className="text-xs text-slate-400 space-y-1">
          <li>• Only the super administrator (moazzamaligujjar5@gmail.com) can change user roles</li>
          <li>• The super administrator's account cannot be modified or removed</li>
          <li>• Admins can access the admin panel but cannot manage other users</li>
          <li>• All role changes are logged in the activity log</li>
        </ul>
      </div>
    </div>
  );
}
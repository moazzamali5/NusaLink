"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export default function AdminPage() {
  const { user, loading, userRole } = useAuth();
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/auth/login");
        return;
      }

      // Check if user is admin or superadmin
      if (userRole === "admin" || userRole === "superadmin") {
        setIsAuthorized(true);
      } else {
        setIsAuthorized(false);
      }
    }
  }, [user, loading, userRole, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-slate-50">Loading...</div>
      </div>
    );
  }

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-900 rounded-lg p-6 border border-red-700">
          <div className="text-center">
            <div className="text-red-400 text-6xl mb-4">🔒</div>
            <h1 className="text-xl font-bold text-slate-50 mb-2">Access Denied</h1>
            <p className="text-slate-300 mb-4">
              You don't have permission to access the admin panel.
            </p>
            <p className="text-sm text-slate-400">
              Only authorized administrators can access this area.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return <AdminDashboard />;
}

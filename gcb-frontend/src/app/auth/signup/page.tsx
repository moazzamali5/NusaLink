"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { PageSection } from "@/components/PageSection";

export default function SignUpPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { signUp, signInWithGoogle, user } = useAuth();
  const router = useRouter();

  // Redirect if already logged in
  if (user) {
    router.push("/riasec");
  }

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      setError("Please enter your first and last name");
      return;
    }

    setLoading(true);

    try {
      await signUp(formData.email, formData.password, {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
      });
      router.push("/riasec");
    } catch (err: any) {
      const message = err.message || "Failed to create account";
      console.error("Signup error:", message);
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setLoading(true);

    try {
      await signInWithGoogle();
      router.push("/riasec");
    } catch (err: any) {
      const message = err.message || "Failed to sign in with Google";
      console.error("Google signup error:", message);
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10 pb-4 min-h-[calc(100vh-200px)] flex items-center">
      <PageSection className="w-full">
        <div className="mx-auto max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl border border-cyan-300/40 bg-gradient-to-br from-sky-900/30 via-slate-950 to-slate-950 p-8"
          >
            <div className="space-y-6">
              {/* Header */}
              <div className="space-y-2 text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-cyan-300">
                  Create Account
                </p>
                <h1 className="font-heading text-2xl font-semibold text-slate-50">
                  Get started today
                </h1>
                <p className="text-sm text-slate-400">
                  Begin your guided career journey
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl bg-red-950/30 border border-red-700/50 p-3 text-sm text-red-200"
                >
                  {error}
                </motion.div>
              )}

              {/* Google Sign Up */}
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleGoogleSignIn}
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 rounded-full border border-slate-600/70 bg-slate-900/60 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-900 disabled:opacity-50"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                {loading ? "Signing up..." : "Sign up with Google"}
              </motion.button>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-700/50"></div>
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-slate-950 px-2 text-slate-400">Or sign up with email</span>
                </div>
              </div>

              {/* Email Form */}
              <form onSubmit={handleEmailSignUp} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                      placeholder="John"
                      required
                      disabled={loading}
                      className="w-full rounded-lg border border-slate-600/70 bg-slate-900/50 px-4 py-2 text-sm text-slate-50 placeholder-slate-500 outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-500/20 disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                      placeholder="Doe"
                      required
                      disabled={loading}
                      className="w-full rounded-lg border border-slate-600/70 bg-slate-900/50 px-4 py-2 text-sm text-slate-50 placeholder-slate-500 outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-500/20 disabled:opacity-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">
                    Email address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="you@example.com"
                    required
                    disabled={loading}
                    className="w-full rounded-lg border border-slate-600/70 bg-slate-900/50 px-4 py-2 text-sm text-slate-50 placeholder-slate-500 outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-500/20 disabled:opacity-50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                    placeholder="••••••••"
                    required
                    disabled={loading}
                    className="w-full rounded-lg border border-slate-600/70 bg-slate-900/50 px-4 py-2 text-sm text-slate-50 placeholder-slate-500 outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-500/20 disabled:opacity-50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">
                    Confirm password
                  </label>
                  <input
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                    placeholder="••••••••"
                    required
                    disabled={loading}
                    className="w-full rounded-lg border border-slate-600/70 bg-slate-900/50 px-4 py-2 text-sm text-slate-50 placeholder-slate-500 outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-500/20 disabled:opacity-50"
                  />
                </div>

                <p className="text-xs text-slate-400">
                  Password must be at least 6 characters long.
                </p>

                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-full bg-cyan-400 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/40 transition hover:bg-cyan-300 disabled:opacity-50"
                >
                  {loading ? "Creating account..." : "Create account"}
                </motion.button>
              </form>

              {/* Sign In Link */}
              <div className="text-center text-sm text-slate-400">
                Already have an account?{" "}
                <Link href="/auth/login" className="text-cyan-300 hover:text-cyan-200 font-semibold">
                  Sign in
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </PageSection>
    </div>
  );
}

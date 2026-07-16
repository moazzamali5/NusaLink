"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/riasec", label: "RIASEC" },
  { href: "/careers", label: "Careers" },
  { href: "/about", label: "About" },
  { href: "/ethics", label: "Ethics & AI" },
];

export function NavBar() {
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, loading, signOut } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut();
    setProfileOpen(false);
    router.push("/");
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="relative h-9 w-9 overflow-hidden rounded-full bg-sky-500/20">
            <Image
              src="/images/GCB.png"
              alt="Guided Careers Borneo logo"
              fill
              sizes="36px"
              className="object-contain"
              priority
              unoptimized
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-wide text-sky-100">
              Guided Careers
            </span>
            <span className="text-xs text-sky-300">Borneo</span>
          </div>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <div className="flex items-center gap-6 text-sm font-medium text-slate-100">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-sky-300"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            {loading ? (
              <div className="h-8 w-24 animate-pulse rounded-full bg-slate-700" />
            ) : user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 rounded-full bg-sky-400/20 px-3 py-2 text-sm font-medium text-sky-100 transition hover:bg-sky-400/30"
                >
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-500/40 text-xs font-semibold text-sky-100">
                    {user.email?.charAt(0).toUpperCase() || "U"}
                  </div>
                  <svg
                    className={`h-4 w-4 transition-transform ${
                      profileOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 14l-7 7m0 0l-7-7m7 7V3"
                    />
                  </svg>
                </button>
                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-48 rounded-lg border border-white/15 bg-slate-900 shadow-lg"
                    >
                      <div className="border-b border-white/10 px-4 py-3">
                        <p className="truncate text-sm text-slate-400">
                          Signed in as
                        </p>
                        <p className="truncate text-sm font-semibold text-slate-100">
                          {user.email}
                        </p>
                      </div>
                      <Link
                        href="/profile"
                        onClick={() => setProfileOpen(false)}
                        className="block px-4 py-2 text-sm text-slate-100 transition hover:bg-slate-800"
                      >
                        Profile
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full px-4 py-2 text-left text-sm text-slate-100 transition hover:bg-slate-800"
                      >
                        Sign out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="rounded-full px-4 py-2 text-sm font-semibold text-sky-100 transition hover:bg-slate-800"
                  prefetch={false}
                >
                  Sign in
                </Link>
                <Link
                  href="/auth/signup"
                  className="rounded-full bg-sky-400 px-5 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/30 transition hover:-translate-y-0.5 hover:bg-sky-300"
                  prefetch={false}
                >
                  Start your journey
                </Link>
              </>
            )}
          </div>
        </div>

        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-slate-100 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          <span className="sr-only">Toggle navigation</span>
          <div className="space-y-1.5">
            <span
              className={`block h-0.5 w-4 rounded-full bg-slate-100 transition-transform ${
                open ? "translate-y-1.5 rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-4 rounded-full bg-slate-100 transition-opacity ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`block h-0.5 w-4 rounded-full bg-slate-100 transition-transform ${
                open ? "-translate-y-1.5 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="border-t border-white/10 bg-slate-950/95 md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-sm text-slate-100">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-2 py-2 transition-colors hover:bg-slate-800/80"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2 border-t border-white/10 pt-2">
                {loading ? (
                  <div className="h-8 w-full animate-pulse rounded-full bg-slate-700" />
                ) : user ? (
                  <>
                    <div className="mb-2 rounded-lg bg-slate-800/50 px-2 py-2">
                      <p className="text-xs text-slate-400">Signed in as</p>
                      <p className="truncate text-sm font-semibold text-slate-100">
                        {user.email}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        handleLogout();
                        setOpen(false);
                      }}
                      className="w-full rounded-lg bg-red-500/20 px-2 py-2 text-sm transition hover:bg-red-500/30"
                    >
                      Sign out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/auth/login"
                      className="mb-2 block rounded-lg px-2 py-2 text-center transition hover:bg-slate-800/80"
                      onClick={() => setOpen(false)}
                      prefetch={false}
                    >
                      Sign in
                    </Link>
                    <Link
                      href="/auth/signup"
                      className="block rounded-full bg-sky-400 px-3 py-2 text-center text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/30"
                      onClick={() => setOpen(false)}
                      prefetch={false}
                    >
                      Start your journey
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}


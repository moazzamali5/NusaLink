export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 text-sm text-slate-300 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <p className="font-semibold text-slate-100">
              Guided Careers Borneo
            </p>
            <p className="text-xs text-slate-400">
              Guiding discovery, empowering decisions.
            </p>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-xs font-semibold text-slate-200 mb-1">Contact us</p>
              <a
                href="mailto:guidedcareersborneo@gmail.com"
                className="text-xs text-cyan-300 hover:text-cyan-200 underline transition-colors"
              >
                guidedcareersborneo@gmail.com
              </a>
            </div>
            <div className="flex flex-wrap gap-4 text-xs text-slate-400">
              <span>© {new Date().getFullYear()} GCB.</span>
              <span>For youth, schools, and communities across Borneo.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}


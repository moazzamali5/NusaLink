import { RiasecForm } from "@/components/RiasecForm";
import { PageSection } from "@/components/PageSection";
import Link from "next/link";

export const metadata = {
  title: "RIASEC Results – Guided Careers Borneo",
};

export default function RiasecPage() {
  return (
    <div className="space-y-10 pb-4">
      <PageSection>
        <div className="space-y-4">
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            RIASEC results entry
          </h1>
          <p className="max-w-2xl text-sm text-slate-200 sm:text-base">
            Use this page to capture your Holland code or the RIASEC types that
            feel closest to you right now. If you have not completed a formal
            questionnaire yet, you can still explore by selecting up to three
            types.
          </p>
          <div className="space-y-4 text-xs text-slate-300">
            <p>
              If you need a questionnaire, you can start with any trusted RIASEC
              assessment recommended by your school or counsellor. Later versions
              of Guided Careers Borneo will include a built‑in, locally adapted
              survey.
            </p>
            <div>
              <a
                href="https://openpsychometrics.org/tests/RIASEC/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-300/50 bg-gradient-to-r from-cyan-900/50 to-sky-900/50 px-5 py-2.5 text-xs font-semibold text-cyan-200 shadow-lg shadow-cyan-500/20 transition-all hover:border-cyan-300 hover:from-cyan-900/70 hover:to-sky-900/70 hover:shadow-xl hover:shadow-cyan-500/30 hover:-translate-y-0.5"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                Take Open-Source RIASEC Assessment
              </a>
            </div>
          </div>
        </div>
      </PageSection>

      <RiasecForm />

      <PageSection>
        <div className="mt-4 grid gap-4 rounded-3xl border border-white/10 bg-slate-950/70 p-5 text-xs text-slate-200 sm:grid-cols-2 sm:p-7">
          <div className="space-y-2">
            <h2 className="text-sm font-semibold text-slate-50">
              What happens after this?
            </h2>
            <p>
              Your RIASEC code does not decide your future. Instead, it gives
              you language to describe what you enjoy and how you like to work.
              Use it to compare different courses, jobs, or pathways and to ask
              better questions.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-sm font-semibold text-slate-50">
              Talk to someone you trust
            </h2>
            <p>
              Share your code and reflections with a counsellor, teacher, or
              mentor. Together, you can explore realistic options that fit your
              situation in Borneo.
            </p>
            <p>
              Learn more about our approach on the{" "}
              <Link href="/ethics" className="text-cyan-300 underline">
                Ethics &amp; AI
              </Link>{" "}
              page.
            </p>
          </div>
        </div>
      </PageSection>
    </div>
  );
}


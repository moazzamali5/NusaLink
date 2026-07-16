import { PageSection } from "@/components/PageSection";

export const metadata = {
  title: "Ethics & AI – Guided Careers Borneo",
};

export default function EthicsPage() {
  return (
    <div className="space-y-10 pb-4">
      <PageSection>
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-amber-200">
            Ethics &amp; safety
          </p>
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            A platform that respects young people, their data, and their
            choices.
          </h1>
          <p className="text-sm text-slate-200 sm:text-base">
            Guided Careers Borneo is designed to be supportive, not
            controlling. We focus on reflection, conversation, and informed
            decision‑making – not labels, predictions, or pressure to follow a
            single path.
          </p>
        </div>
      </PageSection>

      <PageSection>
        <div className="grid gap-6 rounded-3xl border border-white/10 bg-slate-950/75 p-6 text-sm text-slate-200 sm:grid-cols-2 sm:p-8">
          <div className="space-y-3">
            <h2 className="text-base font-semibold text-slate-50">
              Is it ethical and safe?
            </h2>
            <ul className="space-y-2 text-xs">
              <li>
                • The platform does{" "}
                <span className="font-semibold">not diagnose or label</span>{" "}
                users. Results are framed as possibilities and starting points.
              </li>
              <li>
                • Essential features are{" "}
                <span className="font-semibold">not locked behind paywalls</span>{" "}
                so that schools and communities can use the tool fairly.
              </li>
              <li>
                • We{" "}
                <span className="font-semibold">
                  do not sell or trade personal data
                </span>{" "}
                with third parties.
              </li>
              <li>
                • The platform encourages{" "}
                <span className="font-semibold">
                  personal choice and thoughtful reflection
                </span>{" "}
                rather than quick, automated decisions.
              </li>
            </ul>
          </div>
          <div className="space-y-3 rounded-2xl bg-slate-900/60 p-4 text-xs">
            <h2 className="text-sm font-semibold text-slate-50">
              Human guidance matters
            </h2>
            <p>
              Guided Careers Borneo is meant to complement the work of school
              counsellors, teachers, and youth workers – not replace them. We
              strongly encourage users to discuss their reflections with trusted
              adults who understand their full situation.
            </p>
            <p>
              Any decisions about education, training, or work should be made in
              conversation with people who know the young person, their
              strengths, and their responsibilities.
            </p>
          </div>
        </div>
      </PageSection>

      <PageSection>
        <div className="grid gap-6 rounded-3xl border border-amber-300/30 bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900 p-6 text-xs text-slate-200 sm:grid-cols-[minmax(0,_1.1fr)_minmax(0,_0.9fr)] sm:p-8">
          <div className="space-y-2">
            <h2 className="text-base font-semibold text-amber-200">
              Can AI be used?
            </h2>
            <p>
              In the future, AI may be used carefully within Guided Careers
              Borneo to:
            </p>
            <ul className="mt-1 space-y-1">
              <li>• Personalise explanations of RIASEC results.</li>
              <li>• Ask gentle, reflective questions to deepen thinking.</li>
              <li>
                • Help compare different career or study options in clear
                language.
              </li>
            </ul>
          </div>
          <div className="space-y-2 rounded-2xl bg-slate-950/70 p-4">
            <h3 className="text-sm font-semibold text-slate-50">
              Clear boundaries for AI
            </h3>
            <ul className="space-y-1">
              <li>
                • AI will <span className="font-semibold">never decide</span> a
                user’s future.
              </li>
              <li>
                • AI will{" "}
                <span className="font-semibold">
                  not replace counsellors or teachers
                </span>
                .
              </li>
              <li>
                • Any AI feature must be transparent, optional, and aligned with
                local values.
              </li>
            </ul>
            <p className="mt-2 text-[11px] text-slate-400">
              Our priority is always to protect young people&apos;s dignity,
              privacy, and ability to choose.
            </p>
          </div>
        </div>
      </PageSection>
    </div>
  );
}


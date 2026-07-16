import { PageSection } from "@/components/PageSection";

export const metadata = {
  title: "About – Guided Careers Borneo",
};

export default function AboutPage() {
  return (
    <div className="space-y-10 pb-4">
      <PageSection>
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-cyan-300">
            About Guided Careers Borneo
          </p>
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Supporting youths in Borneo to explore meaningful futures.
          </h1>
          <p className="text-sm text-slate-200 sm:text-base">
            Many young people experience uncertainty when thinking about their
            future education and career paths. With the wide range of choices
            available today, making these decisions can feel overwhelming
            without clear guidance or a structured starting point. Guided
            Careers Borneo (GCB) was created to support youths in understanding
            themselves better and exploring meaningful pathways with confidence.
          </p>
        </div>
      </PageSection>

      <PageSection>
        <div className="prose-panel grid gap-6 p-6 text-sm text-slate-900 sm:grid-cols-[minmax(0,_1.2fr)_minmax(0,_0.9fr)] sm:p-8">
          <div className="space-y-3">
            <h2 className="font-heading text-xl font-semibold tracking-tight">
              Our story
            </h2>
            <p>
              Established in 2026 through a shared commitment to youth
              development, Guided Careers Borneo provides tools and guidance
              that encourage self‑discovery and informed decision‑making. Our
              approach focuses on helping individuals recognise their interests,
              strengths, and preferences, while emphasising that each person’s
              journey is unique and shaped by their own choices.
            </p>
            <p>
              By working alongside educators, counsellors, and communities
              across Borneo, Guided Careers Borneo aims to create an environment
              where young people feel supported in exploring possibilities,
              asking questions, and making decisions about their future with
              greater clarity and confidence.
            </p>
          </div>
          <div className="space-y-4 rounded-2xl bg-slate-900/5 p-4 text-xs">
            <h3 className="text-sm font-semibold">At a glance</h3>
            <ul className="space-y-2">
              <li>
                •{" "}
                <span className="font-semibold">
                  Built around the RIASEC model
                </span>{" "}
                – a widely used, research‑backed career interest framework.
              </li>
              <li>
                •{" "}
                <span className="font-semibold">
                  Designed for schools and communities in Borneo
                </span>{" "}
                – taking local context and aspirations seriously.
              </li>
              <li>
                •{" "}
                <span className="font-semibold">Created for collaboration</span>{" "}
                – to be used alongside guidance from teachers, counsellors, and
                families.
              </li>
            </ul>
          </div>
        </div>
      </PageSection>

      <PageSection>
        <div className="grid gap-6 rounded-3xl border border-white/10 bg-slate-950/70 p-6 text-sm text-slate-200 sm:grid-cols-3 sm:p-8">
          <div className="space-y-2">
            <h2 className="text-base font-semibold text-slate-50">Mission</h2>
            <p>
              To empower youths to make informed decisions about their education
              and careers through guided self‑discovery and accessible career
              exploration tools.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-base font-semibold text-slate-50">Vision</h2>
            <p>
              To become a trusted career discovery platform that supports youths
              across Borneo in understanding themselves, exploring
              opportunities, and building confident pathways toward their
              future.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-base font-semibold text-slate-50">Motto</h2>
            <p className="font-semibold text-cyan-200">
              “Guiding discovery, empowering decisions.”
            </p>
            <p className="text-xs text-slate-300">
              Every feature is designed to align with this simple promise.
            </p>
          </div>
        </div>
      </PageSection>
    </div>
  );
}


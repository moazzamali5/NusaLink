import { HeroSection } from "@/components/HeroSection";
import { RiasecOverview } from "@/components/RiasecOverview";
import { HowItWorksTimeline } from "@/components/HowItWorksTimeline";
import { BenefitsSection } from "@/components/BenefitsSection";
import { CallToActionBanner } from "@/components/CallToActionBanner";
import { PageSection } from "@/components/PageSection";

export default function Home() {
  return (
    <div className="space-y-12 pb-4">
      <HeroSection />

      <PageSection className="mt-10">
        <div className="grid gap-6 rounded-3xl border border-white/10 bg-slate-950/70 p-6 sm:grid-cols-2 sm:p-8 lg:p-10">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
              What is this platform?
            </p>
            <h2 className="font-heading text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
              A career discovery space for youths across Borneo.
            </h2>
            <p className="text-sm text-slate-200 sm:text-base">
              This platform is an online career discovery tool designed to help
              youths better understand themselves and explore suitable career
              paths. It is based on the RIASEC model, a widely used and
              research‑backed career interest framework.
            </p>
          </div>
          <div className="space-y-3 rounded-2xl border border-slate-700/70 bg-slate-950/70 p-5 text-xs text-slate-200">
            <h3 className="text-sm font-semibold text-slate-50">
              Who is it for?
            </h3>
            <ul className="space-y-1 list-disc pl-4">
              <li>Secondary school students.</li>
              <li>Sixth form and pre‑university students.</li>
              <li>University students exploring direction.</li>
              <li>Schools, universities, and youth organisations.</li>
            </ul>
          </div>
        </div>
      </PageSection>

      <RiasecOverview />
      <HowItWorksTimeline />
      <BenefitsSection />
      <CallToActionBanner />
    </div>
  );
}


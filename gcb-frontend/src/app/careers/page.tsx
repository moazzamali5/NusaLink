import { CareersExplorer } from "@/components/CareersExplorer";
import { CareerComparison } from "@/components/CareerComparison";
import { PageSection } from "@/components/PageSection";

export const metadata = {
  title: "Career Explorer – Guided Careers Borneo",
};

export default function CareersPage() {
  return (
    <div className="space-y-10 pb-4">
      <PageSection>
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-cyan-300">
            Explore Careers
          </p>
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Browse careers across all RIASEC types.
          </h1>
          <p className="text-sm text-slate-200 sm:text-base">
            Search for careers by title or RIASEC code, or explore by interest category. Click any career to see full job responsibilities and requirements.
          </p>
        </div>
      </PageSection>

      <CareersExplorer />

      <PageSection>
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-purple-300">
            Career Comparison
          </p>
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Compare careers side-by-side.
          </h2>
          <p className="text-sm text-slate-200 sm:text-base">
            Discover overlapping skills and RIASEC personality traits. See what makes each career unique and where they align.
          </p>
        </div>
      </PageSection>

      <PageSection>
        <CareerComparison />
      </PageSection>
    </div>
  );
}

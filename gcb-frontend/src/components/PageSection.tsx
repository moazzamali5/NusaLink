 "use client";

import { ReactNode } from "react";

type PageSectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
};

export function PageSection({ id, children, className }: PageSectionProps) {
  return (
    <section id={id} className={className}>
      <div>
        {children}
      </div>
    </section>
  );
}


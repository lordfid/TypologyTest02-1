import type { ReactNode } from 'react';

type ResultSectionProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function ResultSection({ title, subtitle, children }: ResultSectionProps) {
  return (
    <section className="resultSection">
      <div className="sectionHead">
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}

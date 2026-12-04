import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";

interface PageIntroProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
  crumbs?: { label: string; href?: string }[];
}

export function PageIntro({ eyebrow, title, description, children, crumbs }: PageIntroProps) {
  return (
    <>
      {crumbs?.length ? <Breadcrumbs items={crumbs} /> : null}
      <header className="page-intro">
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{description}</p>
        {children}
      </header>
    </>
  );
}

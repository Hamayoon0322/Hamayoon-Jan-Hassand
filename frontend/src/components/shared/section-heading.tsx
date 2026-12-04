import type { ReactNode } from "react";

export function SectionHeading({
  label,
  title,
  description,
  aside,
  headingId,
}: {
  label: string;
  title: string;
  description?: string;
  aside?: ReactNode;
  headingId?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{label}</p>
      <h2 id={headingId}>{title}</h2>
      {aside ?? (description ? <p>{description}</p> : null)}
    </div>
  );
}

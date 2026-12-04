import type { EducationRecord } from "@/types/content";

/** Dates are displayed only when supplied; a missing date never means "Current". */
export function formatEducationDates(startDate?: string | null, endDate?: string | null): string {
  if (startDate && endDate) return `${startDate} — ${endDate}`;
  if (startDate) return `${startDate} — End date not specified`;
  if (endDate) return `Start date not specified — ${endDate}`;
  return "Dates not specified";
}

export function EducationTimeline({ records }: { records: EducationRecord[] }) {
  return (
    <div className="project-list">
      {records.map((record) => (
        <article className="timeline-item" key={`${record.institution}-${record.program}`}>
          <div className="timeline-date">{formatEducationDates(record.startDate, record.endDate)}</div>
          <div><div className="meta">{record.status ?? "Education"}</div><h3 style={{ margin: "6px 0", font: "650 18px/1.25 Manrope,Arial,sans-serif" }}>{record.program}</h3><p className="small-copy">{record.institution}</p></div>
        </article>
      ))}
    </div>
  );
}

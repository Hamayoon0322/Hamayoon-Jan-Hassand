import Link from "next/link";
import { StatusBadge } from "@/components/shared/status-badge";
import type { Project } from "@/types/content";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="panel">
      <div className="meta">{project.categories.join(" · ") || "Project"}</div>
      <h3 style={{ margin: "12px 0 8px", font: '400 clamp(2.2rem,4vw,3rem)/.92 "Instrument Serif", Georgia, serif' }}>{project.title}</h3>
      <StatusBadge status={project.status} />
      <p className="small-copy">{project.summary}</p>
      {project.evidenceNote ? <p className="meta">{project.evidenceNote}</p> : null}
      <Link className="text-link" href={`/work/${project.slug}`}>View project <span aria-hidden="true">↗</span></Link>
    </article>
  );
}

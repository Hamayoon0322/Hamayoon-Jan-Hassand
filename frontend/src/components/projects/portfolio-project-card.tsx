import Image from "next/image";
import type { PortfolioProject } from "@/data/portfolio-profile";

export function PortfolioProjectCard({ project }: { project: PortfolioProject }) {
  return (
    <article className="portfolio-project-card">
      {project.image ? (
        <div className="portfolio-project-image">
          <Image
            src={project.image}
            alt={project.imageAlt ?? ""}
            width={1200}
            height={750}
            sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
          />
        </div>
      ) : (
        <div className="portfolio-project-art" aria-hidden="true">
          <span>AREA</span><b>01 — RESEARCH IN PROGRESS</b>
        </div>
      )}
      <div className="portfolio-project-body">
        <div className="portfolio-project-kicker">
          <span className="eyebrow">{project.kind}</span>
          <span className="project-stage">{project.stage}</span>
        </div>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <p className="project-role"><strong>Role:</strong> {project.role}</p>
        <ul className="technology-list" aria-label={`${project.name} technologies or focus areas`}>
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        {project.note ? <p className="project-note">{project.note}</p> : null}
        {project.repository ? (
          <a className="text-link" href={project.repository} target="_blank" rel="noreferrer">
            VIEW REPOSITORY <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <span className="project-link-muted">No public repository yet</span>
        )}
      </div>
    </article>
  );
}

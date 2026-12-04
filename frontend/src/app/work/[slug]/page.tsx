import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { UnavailableContentState } from "@/components/shared/content-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { adaptProject } from "@/lib/api/adapters";
import { DjangoApiError, fetchProject } from "@/lib/api/client";
import { createRouteSeoMetadata } from "@/lib/seo-metadata";
import type { Project } from "@/types/content";

// Published detail is resolved against Django at request time; never reuse a
// previously generated route or cache an unpublished/missing-slug response.
export const dynamic = "force-dynamic";

async function getPublishedProject(slug: string): Promise<Project | null> {
  let apiProject;
  try {
    apiProject = await fetchProject(slug);
  } catch (error) {
    if (error instanceof DjangoApiError && error.kind === "not-found") return null;
    throw error;
  }

  return adaptProject(apiProject);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedProject(slug);
  // Resolve missing/unpublished slugs before page streaming begins; API failures
  // other than the detail 404 still propagate as errors, never as not-found.
  if (!project) notFound();

  const title = `${project.title} — Project`;
  const description = project.summary;
  return {
    title,
    description,
    ...createRouteSeoMetadata({
      title,
      description,
      pathname: `/work/${encodeURIComponent(project.slug)}`,
    }),
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let project: Project | null;

  try {
    project = await getPublishedProject(slug);
  } catch (error) {
    if (!(error instanceof DjangoApiError)) throw error;

    return (
      <main className="site-container main-content" id="main-content" tabIndex={-1}>
        <Breadcrumbs items={[{ label: "Work", href: "/work" }, { label: "Project unavailable" }]} />
        <section className="section-tight">
          <UnavailableContentState title="Project details are unavailable">
            The published project could not be loaded. Please try again later.
          </UnavailableContentState>
          <div className="btn-row">
            <Link className="button secondary" href="/work">← BACK TO WORK</Link>
          </div>
        </section>
      </main>
    );
  }

  // Keep Next's not-found signal outside the API error catch so it cannot be
  // mistaken for an unavailable response.
  if (!project) notFound();

  const role = project.role?.trim();
  const evidenceNote = project.evidenceNote?.trim();

  return (
    <main className="site-container main-content" id="main-content" tabIndex={-1}>
      <Breadcrumbs items={[{ label: "Work", href: "/work" }, { label: project.title }]} />
      <header className="page-intro">
        <div className="eyebrow">PROJECT / PUBLISHED DETAILS</div>
        <h1>{project.title}</h1>
        <p>{project.summary}</p>
        <div className="page-intro-meta">
          <StatusBadge status={project.status} />
          {project.categories.map((category) => <span className="tag" key={category}>{category}</span>)}
          {role ? <span className="tag">{role}</span> : null}
          {project.year !== null && project.year !== undefined ? <span className="meta">{project.year}</span> : null}
        </div>
      </header>

      {project.description.trim() ? (
        <section className="section" aria-labelledby="project-overview">
          <div className="section-heading">
            <p className="eyebrow">PROJECT DESCRIPTION</p>
            <h2 id="project-overview">Overview</h2>
          </div>
          <div className="body-copy"><p>{project.description}</p></div>
        </section>
      ) : null}

      {project.technologies.length > 0 ? (
        <section className="section" aria-labelledby="project-technologies">
          <div className="section-heading">
            <p className="eyebrow">TECHNOLOGIES</p>
            <h2 id="project-technologies">Listed technologies</h2>
          </div>
          <div className="page-intro-meta" aria-label="Project technologies">
            {project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}
          </div>
        </section>
      ) : null}

      {evidenceNote ? (
        <section className="section-tight" aria-label="Project evidence note">
          <aside className="callout"><strong>Evidence note.</strong> {evidenceNote}</aside>
        </section>
      ) : null}

      <section className="section-tight">
        <div className="btn-row">
          <Link className="button secondary" href="/work">← BACK TO WORK</Link>
          <Link className="text-link" href="/contact">CONTACT PAGE <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </main>
  );
}

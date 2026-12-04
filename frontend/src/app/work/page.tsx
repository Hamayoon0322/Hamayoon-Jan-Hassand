import type { Metadata } from "next";
import { PageIntro } from "@/components/shared/page-intro";
import { PortfolioProjectCard } from "@/components/projects/portfolio-project-card";
import { portfolioProjects } from "@/data/portfolio-profile";
import { createRouteSeoMetadata } from "@/lib/seo-metadata";

const pageTitle = "Selected Work";
const pageDescription = "Selected software projects by Hamayoon Jan Hassand, with each project shown at its actual stage.";
export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  ...createRouteSeoMetadata({ title: pageTitle, description: pageDescription, pathname: "/work" }),
};

export default function WorkPage() {
  return (
    <main className="site-container main-content" id="main-content" tabIndex={-1}>
      <PageIntro
        eyebrow="WORK / SELECTED PROJECTS"
        title="Making ideas clearer, one project at a time."
        description="A small selection of academic, course, and product work. Each entry is labeled honestly—planned work is not presented as finished software."
      />
      <section className="section" aria-labelledby="work-projects-heading">
        <div className="section-heading">
          <p className="eyebrow">PROJECTS</p>
          <h2 id="work-projects-heading">Different problems. One learning journey.</h2>
          <p>Open a repository where one is available. AREA is still in its early planning stage and has no public code yet.</p>
        </div>
        <div className="portfolio-project-grid">
          {portfolioProjects.map((project) => <PortfolioProjectCard project={project} key={project.slug} />)}
        </div>
      </section>
    </main>
  );
}

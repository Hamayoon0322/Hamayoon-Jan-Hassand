import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/shared/page-intro";
import { portfolioProfile, portfolioProjects, learningAreas, publicLinks } from "@/data/portfolio-profile";
import { createRouteSeoMetadata } from "@/lib/seo-metadata";

const pageTitle = "Résumé";
const pageDescription = "A concise, evidence-led résumé for Hamayoon Jan Hassand, Full-Stack Web Developer and Software Engineering student.";
export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  ...createRouteSeoMetadata({ title: pageTitle, description: pageDescription, pathname: "/resume" }),
};

export default function ResumePage() {
  return (
    <main className="site-container main-content resume-page" id="main-content" tabIndex={-1}>
      <PageIntro
        eyebrow="RÉSUMÉ / SCREEN VERSION"
        title={portfolioProfile.name}
        description={`${portfolioProfile.role} · ${portfolioProfile.location}`}
      />
      <section className="section resume-section">
        <p className="resume-summary">{portfolioProfile.summary}</p>
        <div className="resume-contact-row">
          <a href={`mailto:${portfolioProfile.email}`}>{portfolioProfile.email}</a>
          {publicLinks.map((item) => <a key={item.label} href={item.href} target="_blank" rel="noreferrer">{item.label}</a>)}
        </div>
      </section>
      <section className="section resume-section" aria-labelledby="resume-education">
        <div className="section-heading"><p className="eyebrow">EDUCATION</p><h2 id="resume-education">Kabul University</h2><p>{portfolioProfile.educationDates}</p></div>
        <p>Bachelor of Science in Software Engineering · Faculty of Computer Science</p>
      </section>
      <section className="section resume-section" aria-labelledby="resume-projects">
        <div className="section-heading"><p className="eyebrow">SELECTED PROJECTS</p><h2 id="resume-projects">Work and project context.</h2><p>Project status is stated as supplied; proposed features are not described as implemented.</p></div>
        <div className="resume-project-list">
          {portfolioProjects.map((project) => (
            <article className="resume-project-row" key={project.slug}>
              <div><h3>{project.name}</h3><p>{project.summary}</p><span className="meta">{project.kind} · {project.stage}</span></div>
              {project.repository ? <a href={project.repository} target="_blank" rel="noreferrer">Repository ↗</a> : <span className="meta">No public repository</span>}
            </article>
          ))}
        </div>
      </section>
      <section className="section resume-section" aria-labelledby="resume-skills">
        <div className="section-heading"><p className="eyebrow">TECHNOLOGY & LEARNING</p><h2 id="resume-skills">A developing toolkit.</h2><p>Areas of study and practice; not a professional proficiency rating.</p></div>
        <div className="resume-skills-grid">
          {learningAreas.map((area) => <div key={area.title}><h3>{area.title}</h3><p>{area.items.join(" · ")}</p></div>)}
        </div>
      </section>
      <section className="section-tight">
        <p className="callout">A downloadable résumé is not enabled in this preview. The supplied documents are being kept as source material rather than published without a separate approval.</p>
        <div className="btn-row"><a className="button" href={`mailto:${portfolioProfile.email}`}>REQUEST A COPY BY EMAIL</a><Link className="button secondary" href="/work">VIEW PROJECTS</Link></div>
      </section>
    </main>
  );
}

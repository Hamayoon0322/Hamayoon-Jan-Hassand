import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PortfolioProjectCard } from "@/components/projects/portfolio-project-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { portfolioProfile, portfolioProjects, publicLinks } from "@/data/portfolio-profile";
import { createRouteSeoMetadata } from "@/lib/seo-metadata";

const homeTitle = "Hamayoon Jan Hassand";
const homeDescription =
  "Portfolio of Hamayoon Jan Hassand, a Software Engineering student at Kabul University focused on full-stack web development and thoughtful software.";

export const metadata: Metadata = {
  ...createRouteSeoMetadata({
    title: homeTitle,
    description: homeDescription,
    pathname: "/",
    absoluteTitle: true,
  }),
};

export default function HomePage() {
  return (
    <main className="site-container main-content" id="main-content" tabIndex={-1}>
      <section className="home-hero portfolio-home-hero" aria-labelledby="home-title">
        <div className="home-hero-copy">
          <div className="eyebrow">SOFTWARE ENGINEERING · KABUL, AFGHANISTAN</div>
          <h1 id="home-title">Thoughtful software.<br /><em>Built with purpose.</em></h1>
          <p className="hero-copy">
            I’m {portfolioProfile.name}, a Full-Stack Web Developer and Software Engineering student at Kabul University. I enjoy turning ideas into useful digital experiences and learning how the parts of a product work together.
          </p>
          <div className="btn-row">
            <Link className="button" href="/work">EXPLORE SELECTED WORK <span aria-hidden="true">↗</span></Link>
            <a className="button secondary" href={`mailto:${portfolioProfile.email}`}>GET IN TOUCH</a>
          </div>
          <div className="hero-meta"><span>{portfolioProfile.education}</span><span>{portfolioProfile.location}</span></div>
          <nav className="social-links hero-socials" aria-label="Professional profiles">
            {publicLinks.map((item) => <a key={item.label} href={item.href} target="_blank" rel="noreferrer">{item.label} <span aria-hidden="true">↗</span></a>)}
          </nav>
        </div>
        <div className="home-hero-visual">
          <div className="hero-portrait-wrap">
            <Image
              src={portfolioProfile.portrait}
              alt={`Portrait of ${portfolioProfile.name}`}
              width={1792}
              height={2368}
              priority
              sizes="(max-width: 760px) 70vw, 28vw"
              className="hero-portrait"
            />
            <div className="portrait-caption"><span>HJH</span><span>KABUL, AFGHANISTAN</span></div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="featured-work">
        <SectionHeading
          headingId="featured-work"
          label="01 / SELECTED WORK"
          title="Projects at their real stage."
          description="A mix of shipped course work, an early academic project, and a packaged local-first product initiative."
        />
        <div className="portfolio-project-grid">
          {portfolioProjects.map((project) => <PortfolioProjectCard project={project} key={project.slug} />)}
        </div>
        <p className="portfolio-footnote">Project summaries are based on materials supplied by the owner. Proposal scope and sample/template content are clearly distinguished from implemented work.</p>
      </section>

      <section className="section" aria-labelledby="about-preview">
        <SectionHeading
          headingId="about-preview"
          label="02 / A LITTLE ABOUT ME"
          title="Learning the craft, one thoughtful step at a time."
          description="Currently pursuing a Bachelor’s degree in Software Engineering at Kabul University, with an expected graduation in 2027."
        />
        <div className="two-col profile-snapshot">
          <article className="profile-highlight">
            <span className="eyebrow">CURRENTLY</span>
            <h3>Student · builder · co-founder</h3>
            <p>Alongside my studies, I’m a co-founder and CEO of APPLICATIO, an early-stage technology initiative. I’m especially interested in full-stack development, software engineering, and AI/ML.</p>
            <Link className="text-link" href="/about">MORE ABOUT ME <span aria-hidden="true">↗</span></Link>
          </article>
          <article className="profile-highlight profile-highlight-alt">
            <span className="eyebrow">HOW I LIKE TO WORK</span>
            <h3>Understand first. Build with care.</h3>
            <p>I value clear requirements, maintainable software, honest project status, and learning through practical work.</p>
            <Link className="text-link" href="/expertise">AREAS I’M DEVELOPING <span aria-hidden="true">↗</span></Link>
          </article>
        </div>
      </section>

      <section className="section-tight" aria-labelledby="home-contact">
        <div className="home-cta portfolio-cta">
          <div>
            <div className="eyebrow">OPEN TO A CONVERSATION</div>
            <h2 id="home-contact">Let’s talk about thoughtful software.</h2>
            <p>{portfolioProfile.callToAction}</p>
          </div>
          <a className="button" href={`mailto:${portfolioProfile.email}`}>EMAIL HAMAYOON <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </main>
  );
}

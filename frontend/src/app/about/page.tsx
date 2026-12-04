import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/shared/page-intro";
import { portfolioProfile, learningAreas, languages, publicLinks } from "@/data/portfolio-profile";
import { createRouteSeoMetadata } from "@/lib/seo-metadata";

const pageTitle = "About Hamayoon Jan Hassand";
const pageDescription = "Meet Hamayoon Jan Hassand, a Full-Stack Web Developer and Software Engineering student at Kabul University.";
export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  ...createRouteSeoMetadata({ title: pageTitle, description: pageDescription, pathname: "/about" }),
};

export default function AboutPage() {
  return (
    <main className="site-container main-content" id="main-content" tabIndex={-1}>
      <PageIntro
        eyebrow="ABOUT / THE PERSON BEHIND THE WORK"
        title="Curious about how good software comes together."
        description="I’m Hamayoon Jan Hassand, a Kabul-based Full-Stack Web Developer and Software Engineering student. I’m building my skills through university, hands-on projects, and continuous learning."
      />

      <section className="section" aria-labelledby="about-story">
        <div className="about-profile-grid">
          <figure className="about-portrait-card">
            <Image
              src={portfolioProfile.aboutPortrait}
              alt={`Portrait of ${portfolioProfile.name}`}
              width={1792}
              height={2400}
              sizes="(max-width: 760px) 90vw, 34vw"
            />
            <figcaption><span>Hamayoon Jan Hassand</span><span>KABUL, AFGHANISTAN</span></figcaption>
          </figure>
          <div className="prose about-story-copy">
            <div className="eyebrow">A PRACTICAL, CURIOUS APPROACH</div>
            <h2 id="about-story" className="display">Learn deeply.<br /><em>Build thoughtfully.</em></h2>
            <p>I’m pursuing a Bachelor of Science in Software Engineering at Kabul University. I’m interested in the full process of making software: understanding a problem, shaping a system, building an interface, connecting the pieces, and improving the result.</p>
            <p>My current focus is full-stack web development. I’m also exploring artificial intelligence and machine learning, with an emphasis on learning the fundamentals rather than overstating experience.</p>
            <p>Outside my studies, I’m a co-founder and CEO of APPLICATIO, an early-stage technology initiative. My role includes helping shape its vision, requirements, brand direction, and product review.</p>
            <div className="btn-row">
              <Link className="button" href="/work">SEE SELECTED PROJECTS</Link>
              <a className="button secondary" href={`mailto:${portfolioProfile.email}`}>CONTACT ME</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="education-heading">
        <div className="section-heading">
          <p className="eyebrow">EDUCATION</p>
          <h2 id="education-heading">Building a strong foundation.</h2>
          <p>My academic background and current stage of study.</p>
        </div>
        <div className="education-card">
          <div className="education-date">2023 — 2027 · EXPECTED</div>
          <div>
            <h3>Kabul University</h3>
            <p>Bachelor of Science in Software Engineering</p>
            <span className="meta">Faculty of Computer Science · Kabul, Afghanistan</span>
          </div>
          <span className="education-current">IN PROGRESS</span>
        </div>
        <p className="about-school-note">Previously attended Wazir Mohammad Gul Khan Boys Private High School in Kandahar; graduated in 2023.</p>
      </section>

      <section className="section" aria-labelledby="learning-heading">
        <div className="section-heading">
          <p className="eyebrow">TECHNOLOGY & LEARNING</p>
          <h2 id="learning-heading">A growing toolkit.</h2>
          <p>These are learning and development areas, not a claim of equal proficiency or professional mastery.</p>
        </div>
        <div className="three-col learning-grid">
          {learningAreas.map((area) => (
            <article className="learning-card" key={area.title}>
              <h3>{area.title}</h3>
              <ul>{area.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="languages-heading">
        <div className="section-heading">
          <p className="eyebrow">LANGUAGES</p>
          <h2 id="languages-heading">Communication across languages.</h2>
          <p>Language levels are based on the profile information you provided.</p>
        </div>
        <div className="language-list">
          {languages.map((language) => <div className="language-row" key={language.name}><strong>{language.name}</strong><span>{language.level}</span></div>)}
        </div>
      </section>

      <section className="section-tight" aria-labelledby="about-links-heading">
        <div className="two-col">
          <div>
            <div className="eyebrow">AROUND THE WEB</div>
            <h2 id="about-links-heading" className="display">Keep in touch.</h2>
          </div>
          <nav className="social-links about-socials" aria-label="Public profiles">
            {publicLinks.map((item) => <a key={item.label} href={item.href} target="_blank" rel="noreferrer">{item.label} <span aria-hidden="true">↗</span></a>)}
            <a href={`mailto:${portfolioProfile.email}`}>Email <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
      </section>
    </main>
  );
}

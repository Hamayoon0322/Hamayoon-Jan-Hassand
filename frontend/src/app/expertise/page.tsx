import type { Metadata } from "next";
import { PageIntro } from "@/components/shared/page-intro";
import { learningAreas } from "@/data/portfolio-profile";
import { createRouteSeoMetadata } from "@/lib/seo-metadata";

const pageTitle = "Areas of Study";
const pageDescription = "Technologies and topics Hamayoon Jan Hassand is studying and developing through practice.";
export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  ...createRouteSeoMetadata({ title: pageTitle, description: pageDescription, pathname: "/expertise" }),
};

export default function ExpertisePage() {
  return (
    <main className="site-container main-content" id="main-content" tabIndex={-1}>
      <PageIntro
        eyebrow="EXPERTISE / LEARNING"
        title="A toolkit still taking shape."
        description="These are areas of study and practical learning—not a claim of equal proficiency or professional mastery."
      />
      <section className="section" aria-labelledby="expertise-heading">
        <div className="section-heading">
          <p className="eyebrow">AREAS OF STUDY &amp; PRACTICE</p>
          <h2 id="expertise-heading">Connected parts of software engineering.</h2>
          <p>My current interests span the browser, the server, data, and intelligent systems.</p>
        </div>
        <div className="three-col learning-grid">
          {learningAreas.map((area, index) => (
            <article className="learning-card" key={area.title}>
              <span className="meta">{String(index + 1).padStart(2, "0")} / LEARNING AREA</span>
              <h3>{area.title}</h3>
              <ul>{area.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
      <section className="section-tight">
        <p className="callout">Technology lists can age quickly. I’ll keep this page focused on genuine learning areas and update it as my hands-on experience grows.</p>
      </section>
    </main>
  );
}

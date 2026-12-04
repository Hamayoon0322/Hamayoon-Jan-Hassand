import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/shared/page-intro";
import { portfolioProfile, publicLinks } from "@/data/portfolio-profile";
import { createRouteSeoMetadata } from "@/lib/seo-metadata";

const pageTitle = "Contact";
const pageDescription = "Contact Hamayoon Jan Hassand about software engineering opportunities, web development, or technical collaborations.";
export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  ...createRouteSeoMetadata({ title: pageTitle, description: pageDescription, pathname: "/contact" }),
};

export default function ContactPage() {
  return (
    <main className="site-container main-content" id="main-content" tabIndex={-1}>
      <PageIntro
        eyebrow="CONTACT / START A CONVERSATION"
        title="Let’s talk about what you’re building."
        description={portfolioProfile.callToAction}
      />
      <section className="section contact-layout" aria-labelledby="contact-email-heading">
        <div className="contact-primary">
          <div className="eyebrow">THE BEST WAY TO REACH ME</div>
          <h2 id="contact-email-heading">Send me an email.</h2>
          <p>For software engineering opportunities, web development roles, or a thoughtful technical collaboration, email is the simplest way to get in touch.</p>
          <a className="contact-email" href={`mailto:${portfolioProfile.email}`}>{portfolioProfile.email} <span aria-hidden="true">↗</span></a>
        </div>
        <aside className="contact-social-panel">
          <div className="eyebrow">ELSEWHERE</div>
          <h3>Find me online.</h3>
          <nav className="contact-link-list" aria-label="Contact and social profiles">
            {publicLinks.map((item) => <a key={item.label} href={item.href} target="_blank" rel="noreferrer">{item.label}<span aria-hidden="true">↗</span></a>)}
          </nav>
          <p className="small-copy">Based in {portfolioProfile.location}.</p>
        </aside>
      </section>
      <section className="section-tight">
        <div className="btn-row">
          <Link className="button secondary" href="/work">EXPLORE MY WORK</Link>
          <Link className="text-link" href="/about">ABOUT ME <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </main>
  );
}

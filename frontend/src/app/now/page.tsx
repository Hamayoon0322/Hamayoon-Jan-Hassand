import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/shared/page-intro";
import { projects } from "@/data/projects";
import { createRouteSeoMetadata } from "@/lib/seo-metadata";
const currentInterests = [
  { title: "Full-stack development", description: "Broad area of interest; no specific current course, tool or task has been supplied." },
  { title: "AI & machine learning", description: "A learning interest; no current reading, experiment or milestone has been confirmed." },
  { title: "Requirements engineering", description: "An area connected to AREA; no specific current progress update has been supplied." },
];

const pageTitle = "Now";
const pageDescription = "Current study context and interests, without an invented update date.";
export const metadata: Metadata = {
 title: pageTitle,
 description: pageDescription,
 ...createRouteSeoMetadata({ title: pageTitle, description: pageDescription, pathname: "/now" }),
};

export default function NowPage() {
 const area=projects.find(item=>item.slug==="area");
 return <main className="site-container main-content" id="main-content" tabIndex={-1}>
  <PageIntro eyebrow="NOW / CURRENT CONTEXT" title="What I’m focused on now." description="A snapshot based on the confirmed study and project context. No update date is shown because a dated owner update has not been supplied." />
  <section className="section"><div className="section-heading"><p className="eyebrow">ONE CONFIRMED PROJECT CONTEXT</p><h2>Study, practice, and the work in front of me.</h2></div>{area?<article className="panel"><div className="meta">ACADEMIC PROJECT / IN DEVELOPMENT</div><h3 className="display" style={{fontSize:"clamp(2.5rem,5vw,4rem)",margin:"var(--space-3) 0"}}>{area.title}</h3><p className="small-copy">{area.summary}</p><p className="small-copy">Project details are not currently available publicly.</p></article>:<div className="empty-state">No current project record has been provided.</div>}</section>
  <section className="section"><div className="section-heading"><p className="eyebrow">INTERESTS, NOT INVENTED TO-DO LISTS</p><h2>Subjects I’m learning about.</h2><p>These categories describe interests; they do not imply a timeline, course completion or skill level.</p></div><div className="three-col">{currentInterests.map((item,index)=><article className="interest-card" key={item.title}><div className="meta">0{index+1} / INTEREST · DETAILS NOT SUPPLIED</div><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></section>
  <section className="section"><div className="empty-state"><div className="eyebrow">UPDATE STATUS / UNDATED</div><h3>The next update starts with a real note.</h3><p>When a current update is supplied, it can include a date and a clear summary. This page does not guess what is happening today.</p></div><div className="btn-row"><Link className="button secondary" href="/work">FOLLOW THE WORK AS IT GROWS</Link></div></section>
 </main>;
}

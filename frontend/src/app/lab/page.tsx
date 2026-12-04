import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/shared/page-intro";
import { experiments } from "@/data/content";
import { createRouteSeoMetadata } from "@/lib/seo-metadata";

const pageTitle = "Lab";
const pageDescription = "A labeled home for future experiments; no unbuilt work is presented as a finished experiment.";
export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  ...createRouteSeoMetadata({ title: pageTitle, description: pageDescription, pathname: "/lab" }),
};

export default function LabPage() {
 return <main className="site-container main-content" id="main-content" tabIndex={-1}>
  <PageIntro eyebrow="LAB / STUDIES & EXPERIMENTS" title="A place for the unfinished questions." description="The Lab is reserved for real experiments, prototypes and research notes. None have been supplied for publication yet." />
  <section className="section"><div className="section-heading"><p className="eyebrow">VISUAL STUDY / SIGNATURE LATTICE</p><h2>Let the structure show its seams.</h2><p>The lattice is an identity illustration and static SVG fallback—not a built interactive prototype or data visualization.</p></div><figure className="two-col" style={{margin:0,alignItems:"center"}}><Image src="/projects/signature-lattice-placeholder.svg" alt="Static Signature Lattice visual study, an abstract motif rather than an interactive experiment" width={720} height={520} sizes="(max-width:767px) 100vw, 50vw" style={{width:"100%",height:"auto",background:"var(--ink)"}}/><figcaption className="panel"><div className="eyebrow">CONCEPT / STATIC SVG</div><h3 style={{font:"400 2.5rem/.95 var(--font-display)"}}>Signature Lattice</h3><p className="small-copy">A visual system study from the approved design direction. No Three.js scene, WebGL feature or functional experiment is claimed.</p><span className="status-badge concept">CONCEPT ONLY</span></figcaption></figure></section>
  <section className="section"><div className="section-heading"><p className="eyebrow">EXPERIMENT ARCHIVE</p><h2>Built when it exists. Labeled as it is.</h2></div>{experiments.length?<div className="three-col">{experiments.map(item=><article className="panel" key={item.slug}><span className="status-badge concept">{item.status}</span><h3>{item.title}</h3><p>{item.summary}</p></article>)}</div>:<div className="empty-state"><div className="eyebrow">EMPTY STATE / 00</div><h3>No experiments published yet.</h3><p>Interactive prototypes, research notes and outcomes will appear only after they exist and have been reviewed for sharing.</p></div>}</section>
  <section className="section"><div className="section-heading"><p className="eyebrow">DEVICE & MOTION PRINCIPLES</p><h2>Respect the visitor’s device.</h2></div><div className="three-col"><article className="panel"><h3>Preview paused</h3><p className="small-copy">If future interactive work needs significant resources, provide a clear pause or static view.</p></article><article className="panel"><h3>Static view available</h3><p className="small-copy">The information must remain available without animation, WebGL or a powerful device.</p></article><article className="panel"><h3>Reduced motion</h3><p className="small-copy">This site honors the system reduced-motion preference and never hides essential content behind an animation.</p></article></div></section>
 </main>;
}

import type { Metadata } from "next";
import { PageIntro } from "@/components/shared/page-intro";
import { articles } from "@/data/content";
import { ArticlePreview } from "@/components/content/article-preview";
import { createRouteSeoMetadata } from "@/lib/seo-metadata";

const pageTitle = "Journal";
const pageDescription = "A future archive for sourced, attributed writing by Hamayoon Jan Hassand.";
export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  ...createRouteSeoMetadata({ title: pageTitle, description: pageDescription, pathname: "/journal" }),
};

export default function JournalPage() {
 const publishedArticles = articles.filter((article) => article.status === "published");
 return <main className="site-container main-content" id="main-content" tabIndex={-1}>
  <PageIntro eyebrow="JOURNAL / NOTES & WRITING" title="Ideas worth writing down." description="A journal should contain real writing, attribution and sources. No articles have been supplied for publication yet." />
  <section className="section"><div className="section-heading"><p className="eyebrow">THE ARCHIVE</p><h2>Make room for the first real note.</h2><p>No article titles, dates, summaries or reading times are invented for this preview.</p></div>{publishedArticles.length?<div className="project-list">{publishedArticles.map(article=><ArticlePreview key={article.slug} article={article}/>)}</div>:<div className="empty-state"><div className="eyebrow">JOURNAL / 00</div><h3>A working title will become a real article.</h3><p>The archive is ready for a question, a considered answer, sources and a date. Until then, this is an honest empty state.</p></div>}</section>
  <section className="section"><div className="section-heading"><p className="eyebrow">EDITORIAL INTENT</p><h2>Readable, useful, attributable.</h2></div><div className="three-col"><article className="panel"><h3>One clear question</h3><p className="small-copy">Give each note a real subject and a reason to exist.</p></article><article className="panel"><h3>Cite and qualify</h3><p className="small-copy">Distinguish personal observation from research and outside sources.</p></article><article className="panel"><h3>Comfortable reading</h3><p className="small-copy">Accessible structure, focused measures and no unnecessary visual noise.</p></article></div></section>
 </main>;
}

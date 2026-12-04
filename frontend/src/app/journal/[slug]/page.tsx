import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { articles } from "@/data/content";
import { createRouteSeoMetadata } from "@/lib/seo-metadata";

export function generateStaticParams() { return articles.filter((article)=>article.status==="published").map(({slug})=>({slug})); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const article=articles.find(item=>item.slug===slug&&item.status==="published");if(!article)return {title:"Article not found"};return {title:article.title,description:article.summary,...createRouteSeoMetadata({title:article.title,description:article.summary,pathname:`/journal/${encodeURIComponent(article.slug)}`,type:"article"})};}
export default async function ArticlePage({params}:{params:Promise<{slug:string}>}) {
 const {slug}=await params;const article=articles.find(item=>item.slug===slug&&item.status==="published");if(!article)notFound();
 return <main className="site-container main-content" id="main-content" tabIndex={-1}><Breadcrumbs items={[{label:"Journal",href:"/journal"},{label:article.title}]}/><header className="page-intro"><div className="eyebrow">JOURNAL / ARTICLE</div><h1>{article.title}</h1><p>{article.summary}</p><div className="page-intro-meta"><span className="meta">{article.publishedAt??"Date not supplied"}</span>{article.readingMinutes?<span className="meta">{article.readingMinutes} MIN READ</span>:null}</div></header><section className="section"><div className="article-layout"><article className="article-body">{article.body.map((paragraph,index)=><p key={index}>{paragraph}</p>)}</article><aside className="article-toc"><div className="eyebrow">ARTICLE DETAILS</div><p className="small-copy">Sources and attribution should be added with the article content.</p></aside></div></section></main>;
}

import Link from "next/link";
import type { JournalArticlePreview } from "@/types/content";

export function ArticlePreview({ article }: { article: JournalArticlePreview }) {
  return (
    <article className="project-row">
      <div className="meta">{article.publishedAt ?? "Date not supplied"}</div>
      <div><h3>{article.title}</h3><p>{article.summary}</p></div>
      <div>{article.status === "published" ? <Link className="text-link" href={`/journal/${article.slug}`}>Read <span aria-hidden="true">↗</span></Link> : <span className="tag">Draft</span>}</div>
    </article>
  );
}

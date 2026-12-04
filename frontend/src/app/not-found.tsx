import Link from "next/link";

export default function NotFound() {
  return <main className="site-container main-content" id="main-content" tabIndex={-1}><section className="page-intro"><div className="eyebrow">404 / NOT FOUND</div><h1>This page isn’t here.</h1><p>The address may be out of date, or the page has not been published. No placeholder content is being presented as a real project or article.</p><div className="btn-row"><Link className="button" href="/">RETURN HOME ↗</Link><Link className="button secondary" href="/work">EXPLORE WORK</Link></div></section></main>;
}

import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { portfolioProfile, publicLinks } from "@/data/portfolio-profile";

export function SiteFooter() {
  return (
    <footer className="site-container site-footer">
      <div className="footer-panel">
        <div className="footer-main">
          <Link href="/" className="footer-brand" aria-label="Hamayoon Jan Hassand, home">
            Hamayoon Jan Hassand
            <small>FULL-STACK WEB DEVELOPER · KABUL</small>
          </Link>
          <nav className="footer-nav" aria-label="Footer navigation">
            {siteConfig.footerNavigation.map((item) => (
              <Link href={item.href} key={item.href}>{item.label}</Link>
            ))}
          </nav>
        </div>
        <div className="footer-socials" aria-label="Professional profiles">
          <a href={`mailto:${portfolioProfile.email}`}>Email</a>
          {publicLinks.map((item) => (
            <a href={item.href} key={item.label} target="_blank" rel="noreferrer">{item.label} ↗</a>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Hamayoon Jan Hassand</span>
          <span>KABUL, AFGHANISTAN</span>
          <Link href="/contact">LET’S CONNECT <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </footer>
  );
}

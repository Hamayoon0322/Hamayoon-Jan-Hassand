"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { siteConfig } from "@/lib/site";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDetailsElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const details = menuRef.current;
    if (!details) return;
    const syncOpenState = () => setMenuOpen(details.open);
    details.addEventListener("toggle", syncOpenState);
    return () => details.removeEventListener("toggle", syncOpenState);
  }, []);

  useEffect(() => {
    if (menuRef.current) menuRef.current.open = false;
    setMenuOpen(false);
  }, [pathname]);

  function handleMenuKeyDown(event: KeyboardEvent<HTMLDetailsElement>) {
    if (event.key !== "Escape" || !event.currentTarget.open) return;
    event.preventDefault();
    event.currentTarget.open = false;
    setMenuOpen(false);
    menuRef.current?.querySelector("summary")?.focus();
  }

  return (
    <header className="site-header" aria-label="Site header">
      <Link href="/" className="brandmark" aria-label="Hamayoon Jan Hassand, home">
        Hamayoon Jan Hassand
        <small>FULL-STACK WEB DEVELOPER</small>
      </Link>
      <nav className="primary-nav" aria-label="Primary navigation">
        {siteConfig.desktopNavigation.map((item) => (
          <Link
            href={item.href}
            key={item.href}
            aria-current={isActive(pathname, item.href) ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <Link className="header-action" href="/resume">RÉSUMÉ <span aria-hidden="true">↗</span></Link>
      <details
        className="mobile-menu"
        ref={menuRef}
        onKeyDown={handleMenuKeyDown}
      >
        <summary
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation-panel"
        >
          <span aria-hidden="true">MENU</span>
        </summary>
        <nav id="mobile-navigation-panel" className="mobile-menu-panel" aria-label="Mobile navigation">
          {siteConfig.navigation.map((item) => (
            <Link
              href={item.href}
              key={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/lab">Lab</Link>
          <Link href="/now">Now</Link>
          <Link href="/resume">Résumé</Link>
        </nav>
      </details>
    </header>
  );
}

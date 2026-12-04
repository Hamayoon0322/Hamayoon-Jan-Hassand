export const siteConfig = {
  name: "Hamayoon Jan Hassand",
  brand: "Hamayoon Jan Hassand",
  description:
    "Full-Stack Web Developer and Software Engineering student at Kabul University, based in Kabul, Afghanistan.",
  navigation: [
    { href: "/work", label: "Work" },
    { href: "/expertise", label: "Learning" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
  desktopNavigation: [
    { href: "/work", label: "Work" },
    { href: "/expertise", label: "Learning" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
  footerNavigation: [
    { href: "/work", label: "Work" },
    { href: "/expertise", label: "Learning" },
    { href: "/about", label: "About" },
    { href: "/resume", label: "Résumé" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export function getSiteUrl(): string | undefined {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!value) return undefined;
  try {
    return new URL(value).origin;
  } catch {
    return undefined;
  }
}

export function getAbsoluteUrl(path: string): string | undefined {
  const base = getSiteUrl();
  if (!base) return undefined;
  return new URL(path, base).toString();
}

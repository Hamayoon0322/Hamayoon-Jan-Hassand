import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { PreviewNotice } from "@/components/layout/preview-notice";
import { getSiteUrl } from "@/lib/site";

const siteUrl = getSiteUrl();
const previewBuild = process.env.NEXT_PUBLIC_CONTENT_STAGE !== "ready";

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: "Hamayoon Jan Hassand",
    template: "%s — Hamayoon Jan Hassand",
  },
  description:
    "Portfolio of Hamayoon Jan Hassand, a Full-Stack Web Developer and Software Engineering student at Kabul University.",
  applicationName: "Hamayoon Jan Hassand",
  robots: previewBuild ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: {
    type: "website",
    title: "Hamayoon Jan Hassand",
    description:
      "Full-stack web development, software engineering, and selected projects by Hamayoon Jan Hassand in Kabul, Afghanistan.",
    siteName: "Hamayoon Jan Hassand",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <div className="site-container">
          <SiteHeader />
          <PreviewNotice />
        </div>
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}

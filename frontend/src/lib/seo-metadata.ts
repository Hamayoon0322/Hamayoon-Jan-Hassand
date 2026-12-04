import type { Metadata } from "next";
import { getAbsoluteUrl, siteConfig } from "@/lib/site";

type RouteSeoInput = {
  /** Existing, approved route title (not a new content claim). */
  title: string;
  description: string;
  pathname: string;
  /** The homepage title is already absolute and should not receive the route template. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
};

/**
 * Keep social metadata aligned with each route's existing title/description.
 * Canonicals are emitted only when an owner/operator has configured a site URL;
 * preview builds therefore do not invent a host or create canonical URLs.
 */
export function createRouteSeoMetadata({
  title,
  description,
  pathname,
  absoluteTitle = false,
  type = "website",
}: RouteSeoInput): Pick<Metadata, "openGraph" | "twitter" | "alternates"> {
  const shareTitle = absoluteTitle ? title : `${title} — ${siteConfig.name}`;
  const canonical = getAbsoluteUrl(pathname);

  return {
    openGraph: {
      type,
      title: shareTitle,
      description,
      siteName: siteConfig.brand,
    },
    twitter: {
      card: "summary",
      title: shareTitle,
      description,
    },
    ...(canonical ? { alternates: { canonical } } : {}),
  };
}

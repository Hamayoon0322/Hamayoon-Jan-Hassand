import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const preview = process.env.NEXT_PUBLIC_CONTENT_STAGE !== "ready";
  const siteUrl = getSiteUrl();
  if (preview || !siteUrl) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` };
}

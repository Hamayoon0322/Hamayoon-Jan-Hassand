import type { MetadataRoute } from "next";
import { fetchAllProjects } from "@/lib/api/client";
import type { ApiProject } from "@/lib/api/contracts";
import { getSiteUrl } from "@/lib/site";

// Read published slugs at request time so sitemap entries track the public API.
export const dynamic = "force-dynamic";

const staticRoutes = [
  "",
  "/work",
  "/expertise",
  "/about",
  "/lab",
  "/journal",
  "/now",
  "/resume",
  "/contact",
] as const;

/** Build unique sitemap entries from fixed routes and API-returned project slugs. */
export function buildSitemapEntries(
  siteUrl: string,
  projects: readonly Pick<ApiProject, "slug">[],
): MetadataRoute.Sitemap {
  const projectRoutes = projects.flatMap(({ slug }) => {
    if (typeof slug !== "string" || !slug.trim() || slug !== slug.trim()) return [];
    return [`/work/${encodeURIComponent(slug)}`];
  });
  const routes = [...new Set<string>([...staticRoutes, ...projectRoutes])];

  return routes.map((route) => ({
    url: new URL(route, siteUrl).toString(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  if (process.env.NEXT_PUBLIC_CONTENT_STAGE !== "ready" || !siteUrl) return [];

  let projects: ApiProject[] = [];
  try {
    // The server-only client follows and validates every public API page. The
    // endpoint itself filters unpublished records; on failure, retain static
    // routes only and never expose API errors or manufacture project URLs.
    projects = await fetchAllProjects();
  } catch {
    projects = [];
  }

  return buildSitemapEntries(siteUrl, projects);
}

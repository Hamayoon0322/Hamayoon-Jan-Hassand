import type { Project } from "@/types/content";

export interface ProjectCategoryFilter {
  /** Exact display name returned in ApiProject.categories. */
  name: "Requirements" | "AI & research" | "Academic";
  /** Exact backend category slug; kept explicit and never derived from the display name. */
  slug: "requirements" | "ai-research" | "academic";
}

export const projectCategories = [
  { name: "Requirements", slug: "requirements" },
  { name: "AI & research", slug: "ai-research" },
  { name: "Academic", slug: "academic" },
] as const satisfies readonly ProjectCategoryFilter[];

/** The public project API returns category display names, so filtering is exact and client-side. */
export function projectMatchesCategory(project: Pick<Project, "categories">, selectedCategory: string): boolean {
  return selectedCategory === "All" || project.categories.includes(selectedCategory);
}

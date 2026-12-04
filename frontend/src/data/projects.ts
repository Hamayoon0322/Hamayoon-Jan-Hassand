import type { Project } from "@/types/content";

export const projects: Project[] = [
  {
    slug: "area",
    title: "AREA",
    summary: "An academic project in development exploring human-in-the-loop AI assistance for requirements engineering.",
    description:
      "AREA is an academic project in development exploring human-in-the-loop AI assistance for requirements engineering. The supplied brief does not establish a product feature list, implemented workflow, personal contribution, technology stack, outcomes or testing evidence.",
    status: "in-progress",
    categories: ["Requirements", "AI & research", "Academic"],
    technologies: [],
    coverImage: "/images/placeholders/case-study-cover-placeholder.svg",
    featured: true,
    evidenceNote: "Conceptual diagram only; not a product screen or verified workflow.",
  },
];

export { projectCategories, projectMatchesCategory } from "@/lib/project-categories";
export type { ProjectCategoryFilter } from "@/lib/project-categories";

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

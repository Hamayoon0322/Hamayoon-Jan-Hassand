import { ProjectCard } from "@/components/projects/project-card";
import type { Project } from "@/types/content";

export function ProjectList({ items }: { items: Project[] }) {
  if (!items.length) {
    return <div className="empty-state"><div className="eyebrow">Nothing here yet</div><h2>No matching projects</h2><p>Try a different search or category. More verified work will appear here when details are ready to share.</p></div>;
  }
  return <div className="two-col">{items.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>;
}

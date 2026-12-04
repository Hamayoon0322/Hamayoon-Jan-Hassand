import type { ProjectStatus } from "@/types/content";

const labels: Record<ProjectStatus, string> = {
  completed: "Completed",
  "in-progress": "In progress",
  experimental: "Experiment",
  research: "Research",
  concept: "Concept only",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return <span className={`status-badge${status === "concept" ? " concept" : ""}`}>{labels[status]}</span>;
}

export type ProjectStatus =
  | "completed"
  | "in-progress"
  | "experimental"
  | "research"
  | "concept";

export interface Project {
  slug: string;
  title: string;
  summary: string;
  description: string;
  status: ProjectStatus;
  categories: string[];
  technologies: string[];
  coverImage?: string;
  featured: boolean;
  year?: number | null;
  role?: string;
  evidenceNote?: string;
}

export interface ExpertiseArea {
  id: string;
  title: string;
  context: string;
  description: string;
  relatedProjectSlugs?: string[];
}

export interface JournalArticlePreview {
  slug: string;
  title: string;
  summary: string;
  publishedAt?: string;
  readingMinutes?: number;
  status: "published" | "draft";
}

export interface JournalArticle extends JournalArticlePreview {
  body: string[];
}

export interface LabExperiment {
  slug: string;
  title: string;
  summary: string;
  status: "concept" | "in-progress" | "published";
  /** Work progress is separate from publication status; local records may omit it. */
  stage?: "concept" | "in-progress" | "completed";
  previewImage?: string;
}

export interface EducationRecord {
  institution: string;
  program: string;
  startDate?: string | null;
  endDate?: string | null;
  status?: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

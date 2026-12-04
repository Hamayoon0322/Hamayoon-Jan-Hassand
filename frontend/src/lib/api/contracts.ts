/** Wire contracts for the existing Django REST API at /api/v1/. */

export interface ApiPage<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export type ApiProjectStage =
  | "completed"
  | "in-progress"
  | "experimental"
  | "research"
  | "concept";

export interface ApiProject {
  slug: string;
  title: string;
  summary: string;
  description: string;
  /** Django Project.stage; this is work progress, not editorial publication status. */
  status: ApiProjectStage;
  categories: string[];
  technologies: string[];
  featured: boolean;
  year: number | null;
  role: string;
  evidenceNote: string;
}

export interface ApiJournalArticlePreview {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  readingMinutes: number;
  status: "published";
}

export interface ApiJournalArticleDetail extends ApiJournalArticlePreview {
  body: string[];
}

export type ApiLabStage = "concept" | "in-progress" | "completed";
export type ApiLabStatus = "concept" | "in-progress" | "published";

export interface ApiLabExperiment {
  slug: string;
  title: string;
  summary: string;
  /** Public serializer status; a completed stage is represented here as "published". */
  status: ApiLabStatus;
  /** Work progress, distinct from publication visibility. */
  stage: ApiLabStage;
}

export interface ApiEducationRecord {
  institution: string;
  program: string;
  startDate: string | null;
  endDate: string | null;
  status: string;
}

export interface ApiExpertiseArea {
  /** Stable ExpertiseArea slug. */
  id: string;
  title: string;
  context: string;
  description: string;
  relatedProjectSlugs: string[];
}

export interface ApiHealth {
  status: "ok" | "unavailable";
}

import type {
  ApiEducationRecord,
  ApiExpertiseArea,
  ApiJournalArticleDetail,
  ApiJournalArticlePreview,
  ApiLabExperiment,
  ApiPage,
  ApiProject,
} from "@/lib/api/contracts";
import type {
  EducationRecord,
  ExpertiseArea,
  JournalArticle,
  JournalArticlePreview,
  LabExperiment,
  Project,
} from "@/types/content";

/** Adapt items while retaining pagination metadata for callers. */
export function adaptApiPage<TWire, TView>(
  page: ApiPage<TWire>,
  adaptItem: (item: TWire) => TView,
): ApiPage<TView> {
  return {
    count: page.count,
    next: page.next,
    previous: page.previous,
    results: page.results.map(adaptItem),
  };
}

export function adaptProject(project: ApiProject): Project {
  return {
    slug: project.slug,
    title: project.title,
    summary: project.summary,
    description: project.description,
    status: project.status,
    categories: [...project.categories],
    technologies: [...project.technologies],
    featured: project.featured,
    year: project.year,
    role: project.role,
    evidenceNote: project.evidenceNote,
  };
}

export function adaptJournalPreview(article: ApiJournalArticlePreview): JournalArticlePreview {
  return {
    slug: article.slug,
    title: article.title,
    summary: article.summary,
    publishedAt: article.publishedAt,
    readingMinutes: article.readingMinutes,
    status: article.status,
  };
}

export function adaptJournalDetail(article: ApiJournalArticleDetail): JournalArticle {
  return {
    ...adaptJournalPreview(article),
    body: [...article.body],
  };
}

export function adaptLabExperiment(experiment: ApiLabExperiment): LabExperiment {
  return {
    slug: experiment.slug,
    title: experiment.title,
    summary: experiment.summary,
    status: experiment.status,
    stage: experiment.stage,
  };
}

export function adaptEducationRecord(record: ApiEducationRecord): EducationRecord {
  return {
    institution: record.institution,
    program: record.program,
    startDate: record.startDate,
    endDate: record.endDate,
    status: record.status,
  };
}

export function adaptExpertiseArea(area: ApiExpertiseArea): ExpertiseArea {
  return {
    id: area.id,
    title: area.title,
    context: area.context,
    description: area.description,
    relatedProjectSlugs: [...area.relatedProjectSlugs],
  };
}

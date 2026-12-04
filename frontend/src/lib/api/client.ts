import "server-only";

import type {
  ApiEducationRecord,
  ApiExpertiseArea,
  ApiHealth,
  ApiJournalArticleDetail,
  ApiJournalArticlePreview,
  ApiLabExperiment,
  ApiPage,
  ApiProject,
} from "@/lib/api/contracts";

export const DJANGO_API_TIMEOUT_MS = 8_000;
export const DJANGO_API_PAGE_SIZE = 100;
/** Hard upper bound: even a broken or hostile next link cannot trigger an endless crawl. */
export const DJANGO_API_MAX_PAGES = 100;

export type DjangoApiErrorKind =
  | "configuration"
  | "not-found"
  | "http"
  | "timeout"
  | "network"
  | "invalid-response"
  | "pagination"
  | "pagination-limit";

export class DjangoApiError extends Error {
  constructor(
    message: string,
    readonly kind: DjangoApiErrorKind,
    readonly status?: number,
  ) {
    super(message);
    this.name = "DjangoApiError";
  }
}

export type ApiQueryValue = string | number | boolean | null | undefined;
export type ApiQuery = Readonly<Record<string, ApiQueryValue | readonly ApiQueryValue[]>> | URLSearchParams;

type ApiCollectionPath = "projects/" | "journal/" | "lab/" | "education/" | "expertise/";

export interface FetchAllPagesOptions {
  /** Requested DRF page size. Values above the server's maximum are rejected. */
  pageSize?: number;
  /** A lower limit is useful for callers/tests; the hard upper bound remains DJANGO_API_MAX_PAGES. */
  maxPages?: number;
}

function getApiBaseUrl(): URL {
  const configured = process.env.DJANGO_API_BASE_URL?.trim();
  if (!configured) {
    throw new DjangoApiError(
      "DJANGO_API_BASE_URL is required and must point to the Django /api/v1/ base URL.",
      "configuration",
    );
  }

  let url: URL;
  try {
    url = new URL(configured);
  } catch {
    throw new DjangoApiError(
      "DJANGO_API_BASE_URL must be an absolute HTTP(S) URL ending in /api/v1.",
      "configuration",
    );
  }

  const path = url.pathname.replace(/\/+$/, "");
  if (
    (url.protocol !== "http:" && url.protocol !== "https:")
    || !url.hostname
    || url.username
    || url.password
    || url.search
    || url.hash
    || !path.endsWith("/api/v1")
  ) {
    throw new DjangoApiError(
      "DJANGO_API_BASE_URL must be an HTTP(S) /api/v1 URL without credentials, query, or fragment.",
      "configuration",
    );
  }

  url.pathname = `${path}/`;
  return url;
}

function buildApiUrl(path: string, query?: ApiQuery): URL {
  const baseUrl = getApiBaseUrl();
  if (
    !path
    || path.startsWith("/")
    || path.includes("?")
    || path.includes("#")
    || path.split("/").some((segment) => segment === "." || segment === "..")
  ) {
    throw new DjangoApiError("The requested Django API path is invalid.", "configuration");
  }

  const url = new URL(path, baseUrl);
  if (url.origin !== baseUrl.origin || !url.pathname.startsWith(baseUrl.pathname)) {
    throw new DjangoApiError("The requested Django API path is outside /api/v1/.", "configuration");
  }

  if (query instanceof URLSearchParams) {
    query.forEach((value, key) => url.searchParams.append(key, value));
  } else if (query) {
    for (const [key, rawValue] of Object.entries(query)) {
      if (rawValue === null || rawValue === undefined) continue;
      const values = Array.isArray(rawValue) ? rawValue : [rawValue];
      for (const value of values) {
        if (value !== null && value !== undefined) url.searchParams.append(key, String(value));
      }
    }
  }

  return url;
}

async function requestJsonUrl<T>(url: URL): Promise<T> {
  let response: Response;

  try {
    response = await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(DJANGO_API_TIMEOUT_MS),
    });
  } catch (error) {
    if (error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError")) {
      throw new DjangoApiError(
        `Django API request timed out after ${DJANGO_API_TIMEOUT_MS} ms.`,
        "timeout",
      );
    }
    throw new DjangoApiError("Could not reach the Django API.", "network");
  }

  if (response.status === 404) {
    throw new DjangoApiError("The requested Django API resource was not found or is unpublished.", "not-found", 404);
  }
  if (!response.ok) {
    throw new DjangoApiError(`Django API returned HTTP ${response.status}.`, "http", response.status);
  }

  try {
    return await response.json() as T;
  } catch {
    throw new DjangoApiError("Django API returned an invalid JSON response.", "invalid-response", response.status);
  }
}

async function requestJson<T>(path: string, query?: ApiQuery): Promise<T> {
  return requestJsonUrl<T>(buildApiUrl(path, query));
}

function validateNextPageUrl(next: string, baseUrl: URL, collectionPath: string): URL {
  if (!next.trim()) {
    throw new DjangoApiError("Django API returned an empty pagination URL.", "pagination");
  }

  let url: URL;
  try {
    url = new URL(next, baseUrl);
  } catch {
    throw new DjangoApiError("Django API returned an invalid pagination URL.", "pagination");
  }

  if (
    url.origin !== baseUrl.origin
    || !url.pathname.startsWith(baseUrl.pathname)
    || url.pathname !== collectionPath
    || url.username
    || url.password
    || url.hash
  ) {
    throw new DjangoApiError(
      "Django API pagination attempted to leave the configured API origin or collection path.",
      "pagination",
    );
  }

  return url;
}

function assertApiPage<T>(value: unknown): asserts value is ApiPage<T> {
  if (
    typeof value !== "object"
    || value === null
    || !("count" in value)
    || typeof value.count !== "number"
    || !Number.isInteger(value.count)
    || value.count < 0
    || !("results" in value)
    || !Array.isArray(value.results)
    || !("next" in value)
    || !(value.next === null || typeof value.next === "string")
    || !("previous" in value)
    || !(value.previous === null || typeof value.previous === "string")
  ) {
    throw new DjangoApiError("Django API returned an invalid paginated response.", "invalid-response");
  }
}

function canonicalUrl(url: URL): string {
  const normalized = new URL(url.href);
  normalized.searchParams.sort();
  return normalized.href;
}

/**
 * Fetch every page for one of the existing public list endpoints.
 * Starts at page 1, requests up to the backend maximum (100), validates every
 * continuation URL against the configured origin, API base path, and collection,
 * and stops with a typed error after 100 pages rather than returning partial data.
 */
export async function fetchAllPages<T>(
  path: ApiCollectionPath,
  query?: ApiQuery,
  options: FetchAllPagesOptions = {},
): Promise<T[]> {
  const pageSize = options.pageSize ?? DJANGO_API_PAGE_SIZE;
  const maxPages = options.maxPages ?? DJANGO_API_MAX_PAGES;
  if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > DJANGO_API_PAGE_SIZE) {
    throw new DjangoApiError(
      `Pagination pageSize must be an integer from 1 to ${DJANGO_API_PAGE_SIZE}.`,
      "configuration",
    );
  }
  if (!Number.isInteger(maxPages) || maxPages < 1 || maxPages > DJANGO_API_MAX_PAGES) {
    throw new DjangoApiError(
      `Pagination maxPages must be an integer from 1 to ${DJANGO_API_MAX_PAGES}.`,
      "configuration",
    );
  }

  const baseUrl = getApiBaseUrl();
  let currentUrl: URL | null = buildApiUrl(path, query);
  currentUrl.searchParams.delete("page");
  currentUrl.searchParams.set("page_size", String(pageSize));

  const seen = new Set<string>();
  const results: T[] = [];
  let pagesFetched = 0;

  while (currentUrl) {
    const key = canonicalUrl(currentUrl);
    if (seen.has(key)) {
      throw new DjangoApiError("Django API repeated a pagination URL; pagination stopped to prevent a loop.", "pagination");
    }
    if (pagesFetched >= maxPages) {
      throw new DjangoApiError(
        `Django API pagination exceeded the safety limit of ${maxPages} pages; partial results were discarded.`,
        "pagination-limit",
      );
    }
    seen.add(key);

    const page: unknown = await requestJsonUrl<unknown>(currentUrl);
    assertApiPage<T>(page);
    results.push(...page.results);
    pagesFetched += 1;

    currentUrl = page.next
      ? validateNextPageUrl(page.next, baseUrl, new URL(path, baseUrl).pathname)
      : null;
  }

  return results;
}

export function fetchProjects(query?: ApiQuery): Promise<ApiPage<ApiProject>> {
  return requestJson("projects/", query);
}

export function fetchAllProjects(query?: ApiQuery, options?: FetchAllPagesOptions): Promise<ApiProject[]> {
  return fetchAllPages<ApiProject>("projects/", query, options);
}

export function fetchProject(slug: string): Promise<ApiProject> {
  return requestJson(`projects/${encodeURIComponent(slug)}/`);
}

export function fetchJournalArticles(query?: ApiQuery): Promise<ApiPage<ApiJournalArticlePreview>> {
  return requestJson("journal/", query);
}

export function fetchAllJournalArticles(query?: ApiQuery, options?: FetchAllPagesOptions): Promise<ApiJournalArticlePreview[]> {
  return fetchAllPages<ApiJournalArticlePreview>("journal/", query, options);
}

export function fetchJournalArticle(slug: string): Promise<ApiJournalArticleDetail> {
  return requestJson(`journal/${encodeURIComponent(slug)}/`);
}

export function fetchLabExperiments(query?: ApiQuery): Promise<ApiPage<ApiLabExperiment>> {
  return requestJson("lab/", query);
}

export function fetchAllLabExperiments(query?: ApiQuery, options?: FetchAllPagesOptions): Promise<ApiLabExperiment[]> {
  return fetchAllPages<ApiLabExperiment>("lab/", query, options);
}

export function fetchEducationRecords(query?: ApiQuery): Promise<ApiPage<ApiEducationRecord>> {
  return requestJson("education/", query);
}

export function fetchAllEducationRecords(query?: ApiQuery, options?: FetchAllPagesOptions): Promise<ApiEducationRecord[]> {
  return fetchAllPages<ApiEducationRecord>("education/", query, options);
}

export function fetchExpertiseAreas(query?: ApiQuery): Promise<ApiPage<ApiExpertiseArea>> {
  return requestJson("expertise/", query);
}

export function fetchAllExpertiseAreas(query?: ApiQuery, options?: FetchAllPagesOptions): Promise<ApiExpertiseArea[]> {
  return fetchAllPages<ApiExpertiseArea>("expertise/", query, options);
}

export function fetchHealth(): Promise<ApiHealth> {
  return requestJson("health/");
}

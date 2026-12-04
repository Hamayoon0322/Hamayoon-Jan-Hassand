"use client";

import { useMemo, useState } from "react";
import { ProjectList } from "@/components/projects/project-list";
import { projectMatchesCategory, type ProjectCategoryFilter } from "@/lib/project-categories";
import { normalizeSearch } from "@/lib/format";
import type { Project } from "@/types/content";

export function ProjectFilters({ projects, categories }: { projects: Project[]; categories: readonly ProjectCategoryFilter[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const normalized = normalizeSearch(query);
    return projects.filter((project) => {
      const categoryMatch = projectMatchesCategory(project, activeCategory);
      const searchContent = [project.title, project.summary, project.description, ...project.categories, ...project.technologies].join(" ");
      return categoryMatch && (!normalized || normalizeSearch(searchContent).includes(normalized));
    });
  }, [activeCategory, projects, query]);

  function resetFilters() {
    setQuery("");
    setActiveCategory("All");
  }

  return (
    <>
      <label className="search-label" htmlFor="project-search">Search projects
        <input id="project-search" className="search-input" value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="Try a title or topic" />
      </label>
      <div className="filter-bar">
        <div className="filter-options" role="group" aria-label="Filter projects by category">
          <button type="button" className="filter-chip" aria-pressed={activeCategory === "All"} onClick={() => setActiveCategory("All")}>All</button>
          {categories.map((category) => <button key={category.slug} data-category-slug={category.slug} type="button" className="filter-chip" aria-pressed={activeCategory === category.name} onClick={() => setActiveCategory(category.name)}>{category.name}</button>)}
        </div>
        <button className="button secondary filter-reset" type="button" onClick={resetFilters}>Reset filters</button>
      </div>
      <p className="meta" aria-live="polite" aria-atomic="true">{filtered.length} {filtered.length === 1 ? "project" : "projects"}</p>
      <ProjectList items={filtered} />
    </>
  );
}

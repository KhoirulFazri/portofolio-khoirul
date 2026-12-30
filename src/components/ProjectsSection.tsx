"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Lock, Search, X } from "lucide-react";
import {
  portfolioData,
  type Lang,
  type ProjectCategory,
  type ProjectItem,
  uiStrings,
} from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";
import { ProjectModal } from "./ProjectModal";
import { Reveal } from "./Reveal";

interface ProjectCardProps {
  project: ProjectItem;
  indexNumber: number;
  lang: Lang;
  compact?: boolean;
  onOpen: (slug: string) => void;
}

function ProjectCard({
  project,
  indexNumber,
  lang,
  compact = false,
  onOpen,
}: ProjectCardProps) {
  const t = uiStrings.projects;
  const coverImage = project.images[0];
  const hasPublicLinks = Boolean(
    project.links.demo || project.links.github || project.links.externalUrl
  );
  const formattedIdx = String(indexNumber).padStart(2, "0");

  return (
    <article className="glass-panel glass-panel-interactive group flex h-full flex-col overflow-hidden rounded-xl">
      {/* Screenshot Frame */}
      <button
        type="button"
        onClick={() => onOpen(project.slug)}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-zinc-900/10 bg-zinc-200/50 text-left dark:border-white/10 dark:bg-zinc-950/60"
      >
        {coverImage ? (
          <img
            src={coverImage.src}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.025]"
          />
        ) : (
          <div className="flex h-full w-full items-end p-5">
            <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
              {project.title}
            </p>
          </div>
        )}

        {/* Smoked Monochrome Glass Corner Index & Internal Tag */}
        <div className="pointer-events-none absolute top-2.5 right-2.5 left-2.5 flex items-center justify-between gap-2">
          <span className="rounded-md border border-white/15 bg-black/65 px-2 py-0.5 font-mono text-[10px] font-medium text-white backdrop-blur-md">
            {formattedIdx}
          </span>

          {!hasPublicLinks ? (
            <span className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-black/65 px-2 py-0.5 font-mono text-[10px] text-zinc-100 backdrop-blur-md">
              <Lock className="h-2.5 w-2.5" />
              {t.internalBadge[lang]}
            </span>
          ) : null}
        </div>
      </button>

      {/* Body */}
      <div className={`flex flex-1 flex-col ${compact ? "p-4 sm:p-5" : "p-5 sm:p-6"}`}>
        <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          <span className="truncate">{project.organization[lang]}</span>
          <span className="shrink-0 tabular-nums">{project.period}</span>
        </div>

        <button
          type="button"
          onClick={() => onOpen(project.slug)}
          className="mt-1.5 text-left"
        >
          <h3
            className={`font-semibold tracking-tight text-zinc-950 transition-colors group-hover:underline group-hover:decoration-zinc-400 group-hover:underline-offset-4 dark:text-white dark:group-hover:decoration-zinc-500 ${
              compact ? "text-base" : "text-lg"
            }`}
          >
            {project.title}
          </h3>
        </button>

        <p
          className={`mt-2 flex-1 leading-[1.65] text-zinc-700 dark:text-zinc-300/90 ${
            compact ? "text-xs sm:text-[13px]" : "text-sm"
          }`}
        >
          {project.summary[lang]}
        </p>

        {/* Tech List */}
        <p className="mt-4 font-mono text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
          {project.techStack.slice(0, compact ? 4 : 6).join("  ·  ")}
        </p>

        {/* Footer Actions */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-900/10 pt-3.5 dark:border-white/10">
          <button
            type="button"
            onClick={() => onOpen(project.slug)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-950 transition-colors hover:text-zinc-600 dark:text-white dark:hover:text-zinc-300"
          >
            <span>{t.readCaseStudy[lang]}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
            {project.links.demo ? (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
              >
                <span>{t.liveDemo[lang]}</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ) : null}

            {project.links.github ? (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
              >
                <span>{t.sourceCode[lang]}</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ) : null}

            {project.links.externalUrl && project.links.externalLabel ? (
              <a
                href={project.links.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
              >
                <span>{project.links.externalLabel[lang]}</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const { lang } = usePortfolio();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const pushedByModalRef = useRef(false);

  const projectIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    portfolioData.projects.forEach((p, idx) => {
      map.set(p.slug, idx + 1);
    });
    return map;
  }, []);

  const selectedProject = useMemo(
    () => portfolioData.projects.find((p) => p.slug === selectedSlug) ?? null,
    [selectedSlug]
  );

  // Sync modal state with ?project=slug on initial load and browser Back/Forward
  useEffect(() => {
    const readSlugFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const slug = params.get("project");
      if (slug && portfolioData.projects.some((p) => p.slug === slug)) {
        setSelectedSlug(slug);
      } else {
        setSelectedSlug(null);
        pushedByModalRef.current = false;
      }
    };

    readSlugFromUrl();
    window.addEventListener("popstate", readSlugFromUrl);
    return () => window.removeEventListener("popstate", readSlugFromUrl);
  }, []);

  const openProjectModal = useCallback((slug: string) => {
    setSelectedSlug(slug);
    const url = new URL(window.location.href);
    url.searchParams.set("project", slug);
    window.history.pushState({ projectModal: slug }, "", url.toString());
    pushedByModalRef.current = true;
  }, []);

  const closeProjectModal = useCallback(() => {
    if (pushedByModalRef.current) {
      pushedByModalRef.current = false;
      window.history.back();
      return;
    }
    setSelectedSlug(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("project");
    window.history.replaceState({}, "", url.toString());
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      all: portfolioData.projects.length,
      fullstack: 0,
      enterprise: 0,
      "data-bi": 0,
      ml: 0,
    };
    for (const p of portfolioData.projects) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const isUnfilteredView = activeCategory === "all" && trimmedQuery.length === 0;

  const filteredProjects = useMemo(() => {
    return portfolioData.projects.filter((project) => {
      const matchesCategory =
        activeCategory === "all" || project.category === activeCategory;
      if (!matchesCategory) return false;
      if (!trimmedQuery) return true;
      const haystack = [
        project.title,
        project.summary.id,
        project.summary.en,
        project.organization.id,
        project.organization.en,
        ...project.techStack,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(trimmedQuery);
    });
  }, [activeCategory, trimmedQuery]);

  const featuredProjects = useMemo(
    () => portfolioData.projects.filter((p) => p.featured),
    []
  );
  const archiveProjects = useMemo(
    () => portfolioData.projects.filter((p) => !p.featured),
    []
  );

  const t = uiStrings.projects;

  return (
    <section
      id="projects"
      className="border-b border-zinc-900/[0.08] py-16 sm:py-22 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Section Index Rule */}
          <div className="mb-8 flex items-center gap-4">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              04 / {t.eyebrow[lang]}
            </span>
            <div className="h-px flex-1 bg-zinc-900/10 dark:bg-white/10" />
          </div>

          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-3xl dark:text-white">
              {t.title[lang]}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {t.subtitle[lang]}
            </p>
          </div>
        </Reveal>

        {/* Frosted Glass Filter Toolbar */}
        <Reveal delay={60}>
          <div className="glass-panel mt-8 flex flex-col gap-3 rounded-xl p-3 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Project categories"
          >
            {portfolioData.categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-zinc-950 text-white shadow-xs dark:bg-white dark:text-zinc-950"
                      : "glass-chip text-zinc-700 hover:border-zinc-900/30 hover:text-zinc-950 dark:text-zinc-300 dark:hover:border-white/30 dark:hover:text-white"
                  }`}
                >
                  <span>{cat.label[lang]}</span>
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      active
                        ? "text-zinc-300 dark:text-zinc-600"
                        : "text-zinc-400 dark:text-zinc-500"
                    }`}
                  >
                    {categoryCounts[cat.id]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder[lang]}
              aria-label={t.searchPlaceholder[lang]}
              className="glass-input w-full rounded-lg py-1.5 pr-8 pl-9 text-xs text-zinc-950 placeholder:text-zinc-500 sm:text-sm dark:text-zinc-100 dark:placeholder:text-zinc-500"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
          </div>
        </Reveal>

        {/* Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="glass-panel mt-10 rounded-xl px-6 py-14 text-center">
            <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
              {t.emptyTitle[lang]}
            </h3>
            <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              {t.emptyDesc[lang]}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="mt-4 rounded-lg bg-zinc-950 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              {t.resetFilter[lang]}
            </button>
          </div>
        ) : isUnfilteredView ? (
          /* Two-Tier Editorial Hierarchy: 4 Featured (2x2) + 6 Shipped Archive (3x2) */
          <div className="mt-8 space-y-12">
            <div>
              <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                <span>{t.featuredHeading[lang]}</span>
                <span>01 - 04</span>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {featuredProjects.map((project, idx) => (
                  <Reveal key={project.slug} delay={(idx % 2) * 80} className="h-full">
                    <ProjectCard
                      project={project}
                      indexNumber={projectIndexMap.get(project.slug) ?? 1}
                      lang={lang}
                      onOpen={openProjectModal}
                    />
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="border-t border-zinc-900/10 pt-10 dark:border-white/10">
              <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                <span>{t.archiveHeading[lang]}</span>
                <span>05 - 10</span>
              </div>
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {archiveProjects.map((project, idx) => (
                  <Reveal key={project.slug} delay={(idx % 3) * 65} className="h-full">
                    <ProjectCard
                      project={project}
                      indexNumber={projectIndexMap.get(project.slug) ?? 5}
                      lang={lang}
                      compact
                      onOpen={openProjectModal}
                    />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Filtered / Search Results Grid */
          <div className="mt-8">
            <p className="mb-4 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {t.filteredCount[lang]
                .replace("{count}", String(filteredProjects.length))
                .replace("{total}", String(portfolioData.projects.length))}
            </p>
            <div className="grid gap-5 md:grid-cols-2">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  indexNumber={projectIndexMap.get(project.slug) ?? 1}
                  lang={lang}
                  onOpen={openProjectModal}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Deep-Linked Mini Case Study Modal */}
      <ProjectModal project={selectedProject} onClose={closeProjectModal} />
    </section>
  );
}

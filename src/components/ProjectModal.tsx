"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Check, Link2, Lock, X } from "lucide-react";
import { type ProjectItem, uiStrings } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { lang } = usePortfolio();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setCopiedLink(false);
  }, [project?.slug]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight" && project.images.length > 1) {
        setActiveImageIdx((prev) => (prev + 1) % project.images.length);
      } else if (e.key === "ArrowLeft" && project.images.length > 1) {
        setActiveImageIdx(
          (prev) => (prev - 1 + project.images.length) % project.images.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const t = uiStrings.projects.modal;
  const activeImage = project.images[activeImageIdx];

  const handleCopyShareLink = async () => {
    try {
      const url = `${window.location.origin}${window.location.pathname}?project=${project.slug}`;
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Ignore restricted clipboard environments
    }
  };

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-black/68 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="glass-modal animate-modal-in relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-zinc-900/10 px-5 py-4 sm:px-7 dark:border-white/10">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              <span>{project.period}</span>
              <span>/</span>
              <span>{project.organization[lang]}</span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-1 text-lg font-bold tracking-tight text-zinc-950 sm:text-2xl dark:text-white"
            >
              {project.title}
            </h3>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="glass-chip inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 font-mono text-[11px] font-medium text-zinc-800 transition-colors hover:border-zinc-900/35 hover:text-zinc-950 dark:text-zinc-200 dark:hover:border-white/35 dark:hover:text-white"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-zinc-950 dark:text-white" />
                  <span>{t.linkCopied[lang]}</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{t.copyLink[lang]}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="glass-chip inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-700 transition-colors hover:border-zinc-900/35 hover:text-zinc-950 dark:text-zinc-300 dark:hover:border-white/35 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto px-5 py-6 sm:px-7">
          {/* Links / Confidentiality Bar */}
          <div className="mb-6 flex flex-wrap items-center gap-2.5">
            {project.links.demo ? (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <span>{uiStrings.projects.liveDemo[lang]}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : null}

            {project.links.github ? (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-chip inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium text-zinc-900 transition-colors hover:border-zinc-900/35 dark:text-zinc-100 dark:hover:border-white/35"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : null}

            {project.links.externalUrl && project.links.externalLabel ? (
              <a
                href={project.links.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-chip inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium text-zinc-900 transition-colors hover:border-zinc-900/35 dark:text-zinc-100 dark:hover:border-white/35"
              >
                <span>{project.links.externalLabel[lang]}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : null}

            {project.links.confidentialNote ? (
              <div className="glass-chip inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                <Lock className="h-3.5 w-3.5 shrink-0 text-zinc-500 dark:text-zinc-400" />
                <span>{project.links.confidentialNote[lang]}</span>
              </div>
            ) : null}
          </div>

          {/* Visual Proof First */}
          {project.images.length > 0 && activeImage ? (
            <div className="mb-7">
              <div className="mb-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                <span>{t.gallery[lang]}</span>
                {project.images.length > 1 ? (
                  <span className="tabular-nums">
                    {activeImageIdx + 1} / {project.images.length}
                  </span>
                ) : null}
              </div>

              <div className="glass-panel overflow-hidden rounded-xl">
                <div className="bg-white/60 dark:bg-black/45">
                  <img
                    src={activeImage.src}
                    alt={activeImage.caption[lang]}
                    className="max-h-[410px] w-full object-contain"
                  />
                </div>
                <div className="border-t border-zinc-900/10 px-4 py-2.5 text-xs text-zinc-600 dark:border-white/10 dark:text-zinc-400">
                  {activeImage.caption[lang]}
                </div>
              </div>

              {project.images.length > 1 ? (
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.images.map((img, idx) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      className={`overflow-hidden rounded-lg border transition-opacity ${
                        idx === activeImageIdx
                          ? "border-zinc-950 opacity-100 dark:border-white"
                          : "border-zinc-900/15 opacity-55 hover:opacity-100 dark:border-white/15"
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={img.caption[lang]}
                        className="h-12 w-22 object-cover"
                      />
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}

          {/* 4-Part Frosted Glass Case Study Matrix */}
          <div className="glass-panel overflow-hidden rounded-xl">
            <div className="grid sm:grid-cols-2">
              <div className="border-b border-zinc-900/10 p-4 sm:border-r sm:p-5 dark:border-white/10">
                <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {t.problem[lang]}
                </p>
                <p className="mt-2 text-sm leading-[1.68] text-zinc-700 dark:text-zinc-300">
                  {project.caseStudy.problem[lang]}
                </p>
              </div>

              <div className="border-b border-zinc-900/10 p-4 sm:p-5 dark:border-white/10">
                <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {t.role[lang]}
                </p>
                <p className="mt-2 text-sm leading-[1.68] text-zinc-700 dark:text-zinc-300">
                  {project.caseStudy.role[lang]}
                </p>
              </div>

              <div className="border-b border-zinc-900/10 p-4 sm:border-r sm:border-b-0 sm:p-5 dark:border-white/10">
                <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {t.challenge[lang]}
                </p>
                <p className="mt-2 text-sm leading-[1.68] text-zinc-700 dark:text-zinc-300">
                  {project.caseStudy.challenge[lang]}
                </p>
              </div>

              <div className="p-4 sm:p-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-950 dark:text-white">
                  {t.outcome[lang]}
                </p>
                <p className="mt-2 text-sm leading-[1.68] text-zinc-800 dark:text-zinc-200">
                  {project.caseStudy.outcome[lang]}
                </p>
              </div>
            </div>
          </div>

          {/* Implementation Notes & Tech Stack Split */}
          <div className="mt-7 grid gap-6 border-t border-zinc-900/10 pt-6 lg:grid-cols-12 dark:border-white/10">
            <div className="lg:col-span-8">
              <h4 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {t.highlights[lang]}
              </h4>
              <ul className="space-y-2">
                {project.highlights[lang].map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-[1.68] text-zinc-700 dark:text-zinc-300"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-px w-3 shrink-0 bg-zinc-500 dark:bg-zinc-400"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4">
              <h4 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {t.stackLabel[lang]}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="glass-chip rounded-md px-2.5 py-1 font-mono text-[11px] text-zinc-800 dark:text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-zinc-900/10 px-5 py-2.5 font-mono text-[11px] text-zinc-500 sm:px-7 dark:border-white/10 dark:text-zinc-400">
          <span>?project={project.slug}</span>
          <span>{t.closeHint[lang]}</span>
        </div>
      </div>
    </div>
  );
}

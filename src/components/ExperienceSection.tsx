"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { portfolioData, type ProjectImage, uiStrings } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";
import { Reveal } from "./Reveal";

interface LightboxState {
  photos: ProjectImage[];
  index: number;
}

export function ExperienceSection() {
  const { lang } = usePortfolio();
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightbox(null);
      } else if (e.key === "ArrowRight") {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index + 1) % prev.photos.length }
            : null
        );
      } else if (e.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.photos.length) % prev.photos.length,
              }
            : null
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  const t = uiStrings.experience;
  const activePhoto = lightbox ? lightbox.photos[lightbox.index] : null;

  return (
    <section
      id="experience"
      className="border-b border-zinc-900/[0.08] py-16 sm:py-22 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Section Index Rule */}
          <div className="mb-8 flex items-center gap-4">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              03 / {t.eyebrow[lang]}
            </span>
            <div className="h-px flex-1 bg-zinc-900/10 dark:bg-white/10" />
          </div>

          <h2 className="max-w-2xl text-2xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-3xl dark:text-white">
            {t.title[lang]}
          </h2>
        </Reveal>

        {/* Frosted Glass Split Entries */}
        <div className="mt-10 space-y-6">
          {portfolioData.experience.map((exp, expIdx) => (
            <Reveal key={exp.id} delay={expIdx * 90}>
              <article className="glass-panel grid gap-6 rounded-xl p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Rail: Dates, Organization, Location, Tech */}
              <div className="lg:col-span-4">
                <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
                  <span>0{expIdx + 1}</span>
                  <span>/</span>
                  <span>{exp.period[lang]}</span>
                </div>

                <h3 className="mt-2 text-base font-semibold text-zinc-950 dark:text-white">
                  {exp.company}
                </h3>

                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                  {exp.location} ({exp.workMode})
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="glass-chip rounded-md px-2 py-0.5 font-mono text-[11px] text-zinc-800 dark:text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column: Role, Narrative, Deliverables & Field Photos */}
              <div className="lg:col-span-8">
                <h4 className="text-lg font-bold tracking-tight text-zinc-950 sm:text-xl dark:text-white">
                  {exp.role[lang]}
                </h4>

                <p className="mt-2.5 text-sm leading-[1.7] text-zinc-700 dark:text-zinc-300">
                  {exp.summary[lang]}
                </p>

                <ul className="mt-4 space-y-2.5 text-sm leading-[1.7] text-zinc-700 dark:text-zinc-300">
                  {exp.bullets[lang].map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-px w-3 shrink-0 bg-zinc-500 dark:bg-zinc-400"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Photo Filmstrip */}
                {exp.photos.length > 0 ? (
                  <div className="mt-6 border-t border-zinc-900/10 pt-4 dark:border-white/10">
                    <div className="mb-2.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      <span>{t.photosLabel[lang]}</span>
                      <span>
                        {exp.photos.length} {t.photoCountUnit[lang]}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {exp.photos.map((photo, pIdx) => (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() =>
                            setLightbox({ photos: exp.photos, index: pIdx })
                          }
                          className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-zinc-900/10 bg-zinc-200/50 text-left dark:border-white/12 dark:bg-zinc-900/70"
                        >
                          <img
                            src={photo.src}
                            alt={photo.caption[lang]}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Monochrome Glass Lightbox */}
      {lightbox && activePhoto ? (
        <div
          className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <div
            className="glass-modal animate-modal-in relative w-full max-w-4xl overflow-hidden rounded-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-900/10 px-4 py-2.5 font-mono text-xs text-zinc-600 dark:border-white/10 dark:text-zinc-400">
              <span>
                {lightbox.index + 1} / {lightbox.photos.length}
              </span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close photo preview"
                className="glass-chip inline-flex h-7 w-7 items-center justify-center rounded-md text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="relative flex items-center justify-center bg-black/90">
              <img
                src={activePhoto.src}
                alt={activePhoto.caption[lang]}
                className="max-h-[75vh] w-full object-contain"
              />

              {lightbox.photos.length > 1 ? (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index:
                                (prev.index - 1 + prev.photos.length) %
                                prev.photos.length,
                            }
                          : null
                      )
                    }
                    className="absolute left-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-black/60 text-zinc-100 backdrop-blur-md transition-colors hover:border-white/45 hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index + 1) % prev.photos.length,
                            }
                          : null
                      )
                    }
                    className="absolute right-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-black/60 text-zinc-100 backdrop-blur-md transition-colors hover:border-white/45 hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              ) : null}
            </div>

            <div className="border-t border-zinc-900/10 px-4 py-3 text-xs text-zinc-700 dark:border-white/10 dark:text-zinc-300">
              {activePhoto.caption[lang]}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

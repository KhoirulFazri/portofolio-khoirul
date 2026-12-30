"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import {
  portfolioData,
  type SkillItem,
  uiStrings,
} from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";
import { Reveal } from "./Reveal";

function SkillChip({ item }: { item: SkillItem }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
        item.isConcept
          ? "border border-zinc-900/10 bg-transparent text-zinc-700 hover:border-zinc-900/30 dark:border-white/10 dark:text-zinc-300 dark:hover:border-white/25"
          : "glass-chip text-zinc-900 hover:border-zinc-900/30 dark:text-zinc-100 dark:hover:border-white/30"
      }`}
    >
      {item.logo ? (
        <img
          src={item.logo}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className={`h-4 w-4 shrink-0 object-contain ${
            item.darkInvert ? "dark:invert" : ""
          }`}
        />
      ) : (
        <span
          aria-hidden="true"
          className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500"
        >
          /
        </span>
      )}
      <span>{item.name}</span>
    </span>
  );
}

export function AboutSkillsSection() {
  const { lang } = usePortfolio();
  const { profile, education, skills } = portfolioData;
  const tAbout = uiStrings.about;
  const tSkills = uiStrings.skills;

  return (
    <>
      {/* 01 / ABOUT SECTION */}
      <section
        id="about"
        className="border-b border-zinc-900/[0.08] py-16 sm:py-22 dark:border-white/[0.08]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            {/* Editorial Section Index Rule */}
            <div className="mb-8 flex items-center gap-4">
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                01 / {tAbout.eyebrow[lang]}
              </span>
              <div className="h-px flex-1 bg-zinc-900/10 dark:bg-white/10" />
            </div>

            <h2 className="max-w-3xl text-2xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-3xl sm:leading-[1.2] dark:text-white">
              {tAbout.title[lang]}
            </h2>
          </Reveal>

          {/* Main Asymmetric Grid */}
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column (7 cols): Open Prose + Frosted 2x2 Capabilities Matrix */}
            <Reveal className="lg:col-span-7" delay={60}>
              <div className="space-y-4 text-[15px] leading-[1.76] text-zinc-700 dark:text-zinc-300">
                {profile.about[lang].map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? "text-base font-medium text-zinc-950 dark:text-zinc-100"
                        : undefined
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* 4 Core Capabilities inside a Frosted Glass 2x2 Hairline Slab */}
              <div className="mt-9">
                <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {tAbout.pillarsTitle[lang]}
                </p>

                <div className="glass-panel grid overflow-hidden rounded-xl sm:grid-cols-2">
                  {profile.pillars.map((pillar, idx) => (
                    <div
                      key={pillar.id}
                      className={`p-4 sm:p-5 ${
                        idx < 2
                          ? "border-b border-zinc-900/10 dark:border-white/10"
                          : idx === 2
                            ? "border-b border-zinc-900/10 sm:border-b-0 dark:border-white/10"
                            : ""
                      } ${
                        idx % 2 === 0
                          ? "sm:border-r sm:border-zinc-900/10 dark:sm:border-white/10"
                          : ""
                      }`}
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                          {pillar.index}
                        </span>
                        <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
                          {pillar.title[lang]}
                        </h3>
                      </div>
                      <p className="mt-1.5 pl-6 text-xs leading-[1.65] text-zinc-600 dark:text-zinc-400">
                        {pillar.description[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Right Column (5 cols): Single Unified Frosted Glass Dossier */}
            <Reveal className="lg:col-span-5" delay={140}>
              <aside>
              <div className="glass-panel divide-y divide-zinc-900/10 overflow-hidden rounded-xl dark:divide-white/10">
                {/* Block 1: Education */}
                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      {tAbout.educationTitle[lang]}
                    </span>
                    <span className="font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
                      {education.period}
                    </span>
                  </div>

                  <h3 className="mt-2 text-base font-semibold text-zinc-950 dark:text-white">
                    {education.institution}
                  </h3>
                  <p className="mt-0.5 text-sm text-zinc-700 dark:text-zinc-300">
                    {education.degree[lang]} -{" "}
                    <span className="font-mono text-xs font-semibold text-zinc-950 dark:text-white">
                      GPA {education.gpa}
                    </span>
                  </p>

                  <div className="mt-3.5 border-l-2 border-zinc-900/25 pl-3 dark:border-white/25">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      {tAbout.thesisLabel[lang]}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {education.thesis[lang]}
                    </p>
                  </div>
                </div>

                {/* Block 2: Verified Certificate */}
                <div className="p-5 sm:p-6">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {tAbout.certificationTitle[lang]}
                  </span>

                  <div className="mt-2 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-zinc-950 dark:text-white">
                        {education.certificate.title[lang]}
                      </p>
                      <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                        {education.certificate.issuer} ({education.certificate.year})
                      </p>
                    </div>
                    <a
                      href={education.certificate.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-chip inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-medium text-zinc-900 transition-colors hover:border-zinc-900/40 dark:text-zinc-100 dark:hover:border-white/35"
                    >
                      <span>{tAbout.viewCertificate[lang]}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                {/* Block 3: Languages & Working Habits */}
                <div className="p-5 sm:p-6">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {tAbout.languagesTitle[lang]}
                  </span>

                  <dl className="mt-3 space-y-2 text-xs">
                    {profile.languages.map((item) => (
                      <div
                        key={item.name.en}
                        className="flex items-baseline justify-between gap-3"
                      >
                        <dt className="font-semibold text-zinc-900 dark:text-zinc-100">
                          {item.name[lang]}
                        </dt>
                        <dd className="text-right text-zinc-600 dark:text-zinc-400">
                          {item.level[lang]}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <p className="mt-4 border-t border-zinc-900/10 pt-3.5 text-xs leading-relaxed text-zinc-600 dark:border-white/10 dark:text-zinc-400">
                    {profile.softSkills[lang].join("  ·  ")}
                  </p>
                </div>
              </div>
              </aside>
            </Reveal>
          </div>

          {/* 3-Step Working Approach inside a Horizontal Frosted Prism */}
          <Reveal className="mt-12" delay={100}>
            <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {tAbout.workflowTitle[lang]}
            </p>
            <div className="glass-panel grid divide-y divide-zinc-900/10 overflow-hidden rounded-xl md:grid-cols-3 md:divide-x md:divide-y-0 dark:divide-white/10">
              {profile.workflow.map((wf) => (
                <div key={wf.step} className="p-5 sm:p-6">
                  <span className="font-mono text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                    {wf.step}
                  </span>
                  <h3 className="mt-1.5 text-sm font-semibold text-zinc-950 dark:text-white">
                    {wf.title[lang]}
                  </h3>
                  <p className="mt-1.5 text-xs leading-[1.68] text-zinc-600 dark:text-zinc-400">
                    {wf.description[lang]}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 02 / SKILLS & TECH STACK SPECIFICATION MATRIX */}
      <section
        id="skills"
        className="border-b border-zinc-900/[0.08] py-16 sm:py-22 dark:border-white/[0.08]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-8 flex items-center gap-4">
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                02 / {tSkills.eyebrow[lang]}
              </span>
              <div className="h-px flex-1 bg-zinc-900/10 dark:bg-white/10" />
            </div>

            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-3xl dark:text-white">
                {tSkills.title[lang]}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {tSkills.subtitle[lang]}
              </p>
            </div>
          </Reveal>

          {/* 4-Row Frosted Glass Spec Ledger with Official Brand SVG Logos */}
          <Reveal delay={90}>
            <div className="glass-panel mt-10 divide-y divide-zinc-900/10 overflow-hidden rounded-xl dark:divide-white/10">
            {skills.map((group) => (
              <div
                key={group.id}
                className="grid gap-4 p-5 sm:p-7 lg:grid-cols-12 lg:gap-8"
              >
                <div className="lg:col-span-4">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {group.code}
                    </span>
                    <h3 className="text-base font-semibold tracking-tight text-zinc-950 dark:text-white">
                      {group.label[lang]}
                    </h3>
                  </div>
                  <p className="mt-1.5 pl-6 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {group.description[lang]}
                  </p>
                </div>

                <div className="flex flex-wrap content-start gap-2 lg:col-span-8">
                  {group.items.map((skill) => (
                    <SkillChip key={skill.name} item={skill} />
                  ))}
                </div>
              </div>
            ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

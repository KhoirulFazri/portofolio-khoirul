"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, ChevronDown, Download } from "lucide-react";
import { portfolioData, uiStrings } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";

export function HeroSection() {
  const { lang } = usePortfolio();
  const { profile, contacts } = portfolioData;
  const cvSet = profile.cvFiles[lang];
  const [cvMenuOpen, setCvMenuOpen] = useState(false);
  const cvMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!cvMenuOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (cvMenuRef.current && !cvMenuRef.current.contains(e.target as Node)) {
        setCvMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCvMenuOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [cvMenuOpen]);

  return (
    <section
      id="top"
      className="relative overflow-x-clip border-b border-zinc-900/[0.08] dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pt-16 lg:pb-18">
        {/* Top Monochrome Status Strip */}
        <div className="animate-hero-1 mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-zinc-900/[0.08] pb-4 font-mono text-xs text-zinc-600 dark:border-white/[0.09] dark:text-zinc-400">
          <div className="inline-flex items-center gap-2.5">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-mono-pulse absolute inline-flex h-full w-full rounded-full bg-zinc-950 dark:bg-white" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-zinc-950 dark:bg-white" />
            </span>
            <span>{profile.availability[lang]}</span>
          </div>
          <span>{profile.location[lang]}</span>
        </div>

        {/* Main Asymmetric Editorial Split */}
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="animate-hero-2 lg:col-span-8">
            <p className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {profile.currentRoleTag[lang]}
            </p>

            <h1 className="mt-2.5 text-3xl font-bold tracking-[-0.035em] text-zinc-950 sm:text-5xl sm:leading-[1.06] lg:text-[3.3rem] dark:text-white">
              {profile.fullName}
            </h1>

            <p className="mt-3 text-base font-medium text-zinc-800 sm:text-xl dark:text-zinc-200">
              {profile.headline[lang]}
            </p>

            <p className="mt-5 max-w-[62ch] text-[15px] leading-[1.72] text-zinc-700 sm:text-base dark:text-zinc-300/90">
              {profile.subheadline[lang]}
            </p>

            {/* Target Tracks Frosted Strip */}
            <div className="mt-7">
              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {uiStrings.hero.focusLabel[lang]}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {profile.targetTracks.map((track) => (
                  <span
                    key={track}
                    className="glass-chip rounded-md px-2.5 py-1 text-xs font-medium text-zinc-800 dark:text-zinc-200"
                  >
                    {track}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <span>{uiStrings.hero.viewProjects[lang]}</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              {/* Language-Aware Frosted Glass CV Dropdown */}
              <div ref={cvMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setCvMenuOpen((prev) => !prev)}
                  aria-expanded={cvMenuOpen}
                  aria-haspopup="menu"
                  className="glass-panel glass-panel-interactive inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-zinc-900 dark:text-zinc-100"
                >
                  <Download className="h-4 w-4 text-zinc-600 dark:text-zinc-400" />
                  <span>{uiStrings.hero.downloadCv[lang]}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-zinc-500 transition-transform ${
                      cvMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {cvMenuOpen ? (
                  <div
                    role="menu"
                    className="glass-modal animate-modal-in absolute left-0 z-30 mt-2 w-72 divide-y divide-zinc-900/10 overflow-hidden rounded-xl dark:divide-white/10"
                  >
                    <a
                      href={cvSet.ats}
                      download
                      role="menuitem"
                      onClick={() => setCvMenuOpen(false)}
                      className="block px-3.5 py-3 text-left transition-colors hover:bg-zinc-950/[0.05] dark:hover:bg-white/[0.07]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-zinc-950 dark:text-white">
                          {uiStrings.hero.cvAtsTitle[lang]}
                        </span>
                        <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                          PDF
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] leading-snug text-zinc-600 dark:text-zinc-400">
                        {uiStrings.hero.cvAtsDesc[lang]}
                      </p>
                    </a>

                    <a
                      href={cvSet.corporate}
                      download
                      role="menuitem"
                      onClick={() => setCvMenuOpen(false)}
                      className="block px-3.5 py-3 text-left transition-colors hover:bg-zinc-950/[0.05] dark:hover:bg-white/[0.07]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-zinc-950 dark:text-white">
                          {uiStrings.hero.cvCorpTitle[lang]}
                        </span>
                        <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                          PDF
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] leading-snug text-zinc-600 dark:text-zinc-400">
                        {uiStrings.hero.cvCorpDesc[lang]}
                      </p>
                    </a>
                  </div>
                ) : null}
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-2 py-2.5 text-sm font-medium text-zinc-700 underline decoration-zinc-400 underline-offset-4 transition-colors hover:text-zinc-950 hover:decoration-zinc-950 dark:text-zinc-300 dark:decoration-zinc-600 dark:hover:text-white dark:hover:decoration-white"
              >
                <span>{uiStrings.hero.contactMe[lang]}</span>
              </a>
            </div>

            {/* Direct Links Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-zinc-600 dark:text-zinc-400">
              <a
                href={contacts.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                <span>github.com/KhoirulFazri</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={contacts.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={`mailto:${contacts.email}`}
                className="inline-flex items-center gap-1 transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                <span>{contacts.email}</span>
              </a>
              <a
                href={`https://wa.me/${contacts.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Right Column: Frosted Glass Portrait Frame */}
          <div className="animate-hero-3 mx-auto w-full max-w-[270px] sm:max-w-[290px] lg:col-span-4 lg:max-w-none">
            <figure className="glass-panel glass-panel-interactive overflow-hidden rounded-xl p-2">
              <div className="aspect-[4/5] overflow-hidden rounded-lg bg-zinc-200/70 dark:bg-zinc-900">
                <img
                  src={profile.photo}
                  alt={profile.fullName}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-2 flex items-center justify-between px-1.5 pb-0.5 font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
                <span className="font-medium text-zinc-900 dark:text-zinc-200">
                  {profile.shortName}
                </span>
                <span>S.Kom - 3.80</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Bottom Unified Frosted Glass Prism Ledger */}
        <div className="glass-panel animate-hero-4 mt-12 grid grid-cols-2 divide-zinc-900/10 overflow-hidden rounded-xl sm:grid-cols-4 sm:divide-x dark:divide-white/10">
          {profile.quickFacts.map((fact, idx) => (
            <div
              key={fact.label.en}
              className={`p-4 sm:p-5 ${
                idx < 2 ? "border-b border-zinc-900/10 sm:border-b-0 dark:border-white/10" : ""
              } ${
                idx % 2 === 0
                  ? "border-r border-zinc-900/10 sm:border-r dark:border-white/10"
                  : ""
              }`}
            >
              <p className="font-mono text-2xl font-semibold tracking-tight text-zinc-950 tabular-nums sm:text-[26px] dark:text-white">
                {fact.value}
              </p>
              <p className="mt-1 text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                {fact.label[lang]}
              </p>
              <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                {fact.detail[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

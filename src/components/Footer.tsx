"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { portfolioData, uiStrings } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";

export function Footer() {
  const { lang } = usePortfolio();
  const { profile, contacts } = portfolioData;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-900/[0.08] py-9 dark:border-white/[0.08]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-zinc-950 dark:text-white">
            &copy; {year} {profile.fullName}
          </p>
          <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
            {uiStrings.footer.rights[lang]}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-zinc-600 dark:text-zinc-400">
          <a
            href={contacts.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-950 dark:hover:text-white"
          >
            GitHub
          </a>
          <a
            href={contacts.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-950 dark:hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${contacts.email}`}
            className="transition-colors hover:text-zinc-950 dark:hover:text-white"
          >
            Email
          </a>
          <a
            href="#top"
            className="glass-chip inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-zinc-900 transition-colors hover:border-zinc-900/35 dark:text-zinc-100 dark:hover:border-white/35"
          >
            <ArrowUp className="h-3 w-3" />
            <span>{uiStrings.footer.backToTop[lang]}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

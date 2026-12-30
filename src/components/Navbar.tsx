"use client";

import React, { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { portfolioData, uiStrings } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";

const navItems = [
  { id: "about", key: "about" as const },
  { id: "skills", key: "skills" as const },
  { id: "experience", key: "experience" as const },
  { id: "projects", key: "projects" as const },
  { id: "github-activity", key: "github" as const },
  { id: "contact", key: "contact" as const },
];

export function Navbar() {
  const { lang, toggleLang, theme, toggleTheme, mounted } = usePortfolio();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const elements = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-3 z-40 px-4 sm:px-6 lg:px-8">
      <div className="glass-nav mx-auto max-w-6xl rounded-xl">
        <div className="flex h-13 items-center justify-between px-3.5 sm:px-5">
          {/* Typographic Brand Signature */}
          <a
            href="#top"
            onClick={() => setActiveSection("")}
            className="flex items-baseline gap-2 text-sm font-semibold tracking-tight text-zinc-950 dark:text-white"
          >
            <span>{portfolioData.profile.shortName}</span>
            <span className="font-mono text-[11px] font-normal text-zinc-500 dark:text-zinc-400">
              / S.Kom
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors ${
                    isActive
                      ? "bg-zinc-950/[0.08] text-zinc-950 dark:bg-white/[0.12] dark:text-white"
                      : "text-zinc-600 hover:bg-zinc-950/[0.04] hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100"
                  }`}
                >
                  {uiStrings.nav[item.key][lang]}
                </a>
              );
            })}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-1.5">
            {/* Bilingual Switch */}
            <button
              type="button"
              onClick={toggleLang}
              aria-label={
                lang === "id"
                  ? "Switch language to English"
                  : "Ganti bahasa ke Indonesia"
              }
              className="glass-chip inline-flex h-8 items-center rounded-lg px-2.5 font-mono text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-900/30 hover:text-zinc-950 dark:text-zinc-300 dark:hover:border-white/30 dark:hover:text-white"
            >
              <span
                className={
                  lang === "id"
                    ? "font-semibold text-zinc-950 dark:text-white"
                    : "text-zinc-400 dark:text-zinc-500"
                }
              >
                ID
              </span>
              <span className="mx-1 text-zinc-400/70 dark:text-zinc-600">/</span>
              <span
                className={
                  lang === "en"
                    ? "font-semibold text-zinc-950 dark:text-white"
                    : "text-zinc-400 dark:text-zinc-500"
                }
              >
                EN
              </span>
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="glass-chip inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-700 transition-colors hover:border-zinc-900/30 hover:text-zinc-950 dark:text-zinc-300 dark:hover:border-white/30 dark:hover:text-white"
            >
              {mounted ? (
                theme === "dark" ? (
                  <Sun className="h-3.5 w-3.5" />
                ) : (
                  <Moon className="h-3.5 w-3.5" />
                )
              ) : (
                <span className="h-3.5 w-3.5" />
              )}
            </button>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="glass-chip inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-700 transition-colors hover:border-zinc-900/30 dark:text-zinc-300 dark:hover:border-white/30 md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer inside Floating Glass Capsule */}
        {mobileOpen ? (
          <div className="border-t border-zinc-900/10 px-4 py-2.5 dark:border-white/10 md:hidden">
            <nav
              className="flex flex-col divide-y divide-zinc-900/[0.06] dark:divide-white/[0.06]"
              aria-label="Mobile navigation"
            >
              {navItems.map((item, idx) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                >
                  <span>{uiStrings.nav[item.key][lang]}</span>
                  <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}

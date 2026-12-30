"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Loader2,
  Lock,
  RefreshCw,
} from "lucide-react";
import { portfolioData, uiStrings } from "@/data/portfolio";
import type {
  ContributionDay,
  GitHubContributionPayload,
} from "@/lib/github";
import { usePortfolio } from "./PortfolioContext";
import { Reveal } from "./Reveal";

const MONTHS_SHORT_EN = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const MONTHS_SHORT_ID = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

const MONTHS_LONG_EN = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const MONTHS_LONG_ID = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

// 5-level pure monochrome glass luminance ramp (zero color tint)
const LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-zinc-900/[0.045] dark:bg-white/[0.045] border border-zinc-900/[0.05] dark:border-white/[0.05]",
  1: "bg-zinc-400/65 dark:bg-white/22",
  2: "bg-zinc-600/80 dark:bg-white/44",
  3: "bg-zinc-800/90 dark:bg-white/70",
  4: "bg-zinc-950 dark:bg-white dark:shadow-[0_0_8px_rgba(255,255,255,0.38)]",
};

export function GitHubActivitySection() {
  const { lang } = usePortfolio();
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [data, setData] = useState<GitHubContributionPayload | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);
  const [expandedRepos, setExpandedRepos] = useState<Record<string, boolean>>({});
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const loadYear = useCallback(async (year: number, forceRefresh = false) => {
    if (forceRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    try {
      const url = `/api/github?year=${year}${forceRefresh ? "&refresh=1" : ""}`;
      const res = await fetch(url, forceRefresh ? { cache: "no-store" } : undefined);
      if (res.ok) {
        const payload = (await res.json()) as GitHubContributionPayload;
        setData(payload);
      }
    } catch {
      // Retain previous payload if offline
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadYear(selectedYear, false);
  }, [selectedYear, loadYear]);

  // On narrow mobile viewports where horizontal scroll appears, anchor to latest months
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el && el.scrollWidth > el.clientWidth) {
      el.scrollLeft = el.scrollWidth;
    }
  }, [data?.year, data?.days.length]);

  const { weeks, monthLabels } = useMemo(() => {
    const days = data?.days ?? [];
    if (days.length === 0) {
      return {
        weeks: [] as (ContributionDay | null)[][],
        monthLabels: new Map<number, string>(),
      };
    }

    const firstDayOfWeek = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
    const totalSlots = firstDayOfWeek + days.length;
    const weekCount = Math.ceil(totalSlots / 7);
    const grid: (ContributionDay | null)[][] = Array.from({ length: weekCount }, () =>
      Array.from({ length: 7 }, () => null)
    );

    for (let i = 0; i < days.length; i++) {
      const slot = firstDayOfWeek + i;
      const weekIdx = Math.floor(slot / 7);
      const weekday = new Date(`${days[i].date}T00:00:00Z`).getUTCDay();
      grid[weekIdx][weekday] = days[i];
    }

    const labels = new Map<number, string>();
    const monthNames = lang === "id" ? MONTHS_SHORT_ID : MONTHS_SHORT_EN;
    let lastMonth = -1;
    let lastLabeledCol = -3;

    for (let w = 0; w < grid.length; w++) {
      const firstRealDay = grid[w].find((cell) => cell !== null);
      if (!firstRealDay) continue;
      const monthIdx = Number.parseInt(firstRealDay.date.slice(5, 7), 10) - 1;
      if (monthIdx !== lastMonth && w - lastLabeledCol >= 2) {
        labels.set(w, monthNames[monthIdx]);
        lastMonth = monthIdx;
        lastLabeledCol = w;
      }
    }

    return { weeks: grid, monthLabels: labels };
  }, [data?.days, lang]);

  const t = uiStrings.github;
  const years = data?.availableYears ?? [2026, 2025, 2024, 2023];
  const longMonths = lang === "id" ? MONTHS_LONG_ID : MONTHS_LONG_EN;

  const formatDayLabel = (day: ContributionDay) => {
    const formattedDate = new Date(`${day.date}T00:00:00Z`).toLocaleDateString(
      lang === "id" ? "id-ID" : "en-US",
      { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }
    );
    if (day.count === 0) {
      return `${t.noContribOn[lang]} ${formattedDate}`;
    }
    return `${day.count} ${t.contribOn[lang]} ${formattedDate}`;
  };

  const toggleRepoCommits = (key: string) => {
    setExpandedRepos((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      id="github-activity"
      className="border-b border-zinc-900/[0.08] py-16 sm:py-22 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Section Index Rule */}
          <div className="mb-8 flex items-center gap-4">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              05 / {t.eyebrow[lang]}
            </span>
            <div className="h-px flex-1 bg-zinc-900/10 dark:bg-white/10" />
          </div>

          {/* Header + Telemetry Toolbar */}
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <h2 className="max-w-2xl text-2xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-3xl dark:text-white">
                {t.title[lang]}
              </h2>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-zinc-600 dark:text-zinc-400">
                <span className="inline-flex items-center gap-2">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-mono-pulse absolute inline-flex h-full w-full rounded-full bg-zinc-950 dark:bg-white" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-zinc-950 dark:bg-white" />
                  </span>
                  {t.liveBadge[lang]}
                </span>
                {data ? (
                  <span className="tabular-nums">
                    {t.allYearsTotal[lang]}:{" "}
                    <strong className="text-zinc-950 dark:text-white">
                      {data.allTimeTotal}
                    </strong>
                  </span>
                ) : null}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => loadYear(selectedYear, true)}
                disabled={refreshing || loading}
                className="glass-chip inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-900/35 hover:text-zinc-950 disabled:opacity-50 dark:text-zinc-200 dark:hover:border-white/35 dark:hover:text-white"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
                <span>{t.refresh[lang]}</span>
              </button>

              <a
                href={portfolioData.contacts.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-chip inline-flex items-center gap-1 rounded-lg px-3 py-1.5 font-mono text-xs font-medium text-zinc-900 transition-colors hover:border-zinc-900/35 dark:text-zinc-100 dark:hover:border-white/35"
              >
                <span>@KhoirulFazri</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Calendar + Year Rail */}
        <Reveal delay={90}>
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Left 10 Cols: Frosted Monochrome Heatmap + Monthly Git Log */}
          <div className="min-w-0 lg:col-span-10">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                {loading && !data ? (
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-zinc-500">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    {t.loading[lang]}
                  </span>
                ) : (
                  <>
                    <span className="font-mono text-base font-semibold text-zinc-950 tabular-nums dark:text-white">
                      {data?.totalContributions ?? 0}
                    </span>{" "}
                    {t.contributionsIn[lang]} {selectedYear}
                  </>
                )}
              </h3>

              {hoveredDay ? (
                <span className="font-mono text-xs text-zinc-600 tabular-nums dark:text-zinc-400">
                  {formatDayLabel(hoveredDay)}
                </span>
              ) : null}
            </div>

            {/* Full-Width 53-Week Monochrome Glass Heatmap */}
            <div className="glass-panel rounded-xl p-4 sm:p-5">
              <div ref={scrollContainerRef} className="overflow-x-auto pb-1">
                <div className="min-w-[640px] w-full">
                  {weeks.length > 0 ? (
                    <div className="mb-1.5 flex items-center">
                      <div className="w-8 shrink-0" />
                      <div
                        className="grid flex-1 gap-[3px]"
                        style={{
                          gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
                        }}
                      >
                        {weeks.map((_, wIdx) => (
                          <div key={wIdx} className="relative h-4">
                            {monthLabels.has(wIdx) ? (
                              <span className="absolute top-0 left-0 font-mono text-[10px] whitespace-nowrap text-zinc-500 dark:text-zinc-400">
                                {monthLabels.get(wIdx)}
                              </span>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  <div className="flex items-stretch">
                    <div className="grid w-8 shrink-0 grid-rows-7 gap-[3px] pr-1.5 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                      <span className="flex items-center" />
                      <span className="flex items-center">Mon</span>
                      <span className="flex items-center" />
                      <span className="flex items-center">Wed</span>
                      <span className="flex items-center" />
                      <span className="flex items-center">Fri</span>
                      <span className="flex items-center" />
                    </div>

                    <div
                      className="relative grid flex-1 gap-[3px]"
                      style={{
                        gridTemplateColumns: `repeat(${Math.max(weeks.length, 53)}, minmax(0, 1fr))`,
                      }}
                    >
                      {loading ? (
                        <div className="absolute inset-0 z-10 flex items-center justify-center rounded bg-white/50 backdrop-blur-[2px] dark:bg-black/45">
                          <Loader2 className="h-4 w-4 animate-spin text-zinc-600 dark:text-zinc-300" />
                        </div>
                      ) : null}

                      {weeks.map((week, wIdx) => (
                        <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                          {week.map((day, dIdx) =>
                            day ? (
                              <button
                                key={day.date}
                                type="button"
                                onMouseEnter={() => setHoveredDay(day)}
                                onFocus={() => setHoveredDay(day)}
                                onMouseLeave={() => setHoveredDay(null)}
                                title={formatDayLabel(day)}
                                aria-label={formatDayLabel(day)}
                                className={`aspect-square w-full rounded-[2px] transition-transform hover:z-10 hover:scale-125 focus:z-10 focus:scale-125 focus:outline-none ${LEVEL_CLASSES[day.level]}`}
                              />
                            ) : (
                              <span
                                key={`empty-${wIdx}-${dIdx}`}
                                className="aspect-square w-full"
                              />
                            )
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-900/10 pt-3 font-mono text-[11px] text-zinc-500 dark:border-white/10 dark:text-zinc-400">
                <a
                  href="https://docs.github.com/articles/why-are-my-contributions-not-showing-up-on-my-profile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-zinc-400 underline-offset-4 hover:text-zinc-950 dark:decoration-zinc-600 dark:hover:text-white"
                >
                  {t.learnCount[lang]}
                </a>

                <div className="flex items-center gap-1.5">
                  <span>{t.less[lang]}</span>
                  {([0, 1, 2, 3, 4] as const).map((lvl) => (
                    <span
                      key={lvl}
                      className={`inline-block h-[11px] w-[11px] rounded-[2px] ${LEVEL_CLASSES[lvl]}`}
                    />
                  ))}
                  <span>{t.more[lang]}</span>
                </div>
              </div>
            </div>

            {data?.source === "public-html" && data.privateContributionsCount === 0 ? (
              <p className="mt-2.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {t.privateHint[lang]}
              </p>
            ) : null}

            {/* Frosted Monochrome Git-Log Monthly Ledger */}
            <div className="mt-8">
              <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {t.activityTitle[lang]} - {selectedYear}
              </h4>

              {data && data.privateContributionsCount > 0 ? (
                <div className="glass-chip mt-3 flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-xs text-zinc-800 dark:text-zinc-200">
                  <Lock className="h-3.5 w-3.5 shrink-0 text-zinc-500 dark:text-zinc-400" />
                  <span>
                    {t.privateContribs[lang].replace(
                      "{count}",
                      String(data.privateContributionsCount)
                    )}
                  </span>
                </div>
              ) : null}

              {data &&
              data.monthlyActivity.length === 0 &&
              data.privateContributionsCount === 0 ? (
                <p className="mt-3 border-t border-zinc-900/10 pt-4 text-xs text-zinc-600 dark:border-white/10 dark:text-zinc-400">
                  {t.emptyActivity[lang]}
                </p>
              ) : (
                <div className="mt-4 space-y-6">
                  {(data?.monthlyActivity ?? []).map((month) => {
                    const monthLabel = `${longMonths[month.monthIndex]} ${month.year}`;
                    return (
                      <div key={month.monthKey}>
                        <div className="mb-2.5 flex items-center gap-3">
                          <span className="text-xs font-semibold text-zinc-950 dark:text-white">
                            {monthLabel}
                          </span>
                          <div className="h-px flex-1 bg-zinc-900/10 dark:bg-white/10" />
                        </div>

                        <div className="glass-panel divide-y divide-zinc-900/10 overflow-hidden rounded-xl dark:divide-white/10">
                          {/* Commits per Repository */}
                          {month.repoCommits.length > 0 ? (
                            <div className="p-4 sm:p-5">
                              <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                                {t.createdCommits[lang]
                                  .replace("{commits}", String(month.totalCommits))
                                  .replace("{repos}", String(month.repoCommits.length))}
                              </p>

                              <div className="mt-3 divide-y divide-zinc-900/[0.06] dark:divide-white/[0.07]">
                                {month.repoCommits.map((rc) => {
                                  const expandKey = `${month.monthKey}:${rc.repoName}`;
                                  const isExpanded = Boolean(expandedRepos[expandKey]);
                                  const ratio = Math.max(
                                    10,
                                    Math.round((rc.commitCount / month.totalCommits) * 100)
                                  );

                                  return (
                                    <div key={rc.repoName} className="py-2.5 first:pt-0 last:pb-0">
                                      <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div className="flex min-w-0 items-center gap-2">
                                          <button
                                            type="button"
                                            onClick={() => toggleRepoCommits(expandKey)}
                                            aria-expanded={isExpanded}
                                            className="inline-flex items-center gap-1 text-left font-mono text-xs font-semibold text-zinc-950 hover:underline dark:text-white"
                                          >
                                            {isExpanded ? (
                                              <ChevronDown className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                                            ) : (
                                              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                                            )}
                                            <span className="truncate">{rc.repoName}</span>
                                          </button>

                                          <a
                                            href={rc.repoUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`Open ${rc.repoName} on GitHub`}
                                            className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                                          >
                                            <ArrowUpRight className="h-3 w-3" />
                                          </a>
                                        </div>

                                        <div className="flex items-center gap-3">
                                          <button
                                            type="button"
                                            onClick={() => toggleRepoCommits(expandKey)}
                                            className="font-mono text-[11px] text-zinc-600 tabular-nums hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                                          >
                                            {rc.commitCount} {t.commitsUnit[lang]} (
                                            {isExpanded
                                              ? t.hideCommits[lang]
                                              : t.showCommits[lang]}
                                            )
                                          </button>
                                          <div className="hidden h-1.5 w-20 overflow-hidden rounded-full bg-zinc-900/10 sm:block dark:bg-white/10">
                                            <div
                                              className="h-full rounded-full bg-zinc-900 dark:bg-white"
                                              style={{ width: `${ratio}%` }}
                                            />
                                          </div>
                                        </div>
                                      </div>

                                      {isExpanded ? (
                                        <ul className="mt-2.5 space-y-1.5 border-l border-zinc-900/15 pl-3.5 dark:border-white/15">
                                          {rc.commits.map((commit) => {
                                            const cDate = new Date(
                                              commit.date
                                            ).toLocaleDateString(
                                              lang === "id" ? "id-ID" : "en-US",
                                              { day: "numeric", month: "short" }
                                            );
                                            return (
                                              <li
                                                key={commit.sha}
                                                className="flex items-start justify-between gap-3 text-xs"
                                              >
                                                <div className="flex min-w-0 items-start gap-2">
                                                  <a
                                                    href={commit.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="shrink-0 font-mono text-[11px] text-zinc-600 underline decoration-zinc-400 underline-offset-2 hover:text-zinc-950 dark:text-zinc-400 dark:decoration-zinc-600 dark:hover:text-white"
                                                  >
                                                    {commit.shortSha}
                                                  </a>
                                                  <span className="truncate text-zinc-800 dark:text-zinc-200">
                                                    {commit.message}
                                                  </span>
                                                </div>
                                                <span className="shrink-0 font-mono text-[11px] text-zinc-500 tabular-nums dark:text-zinc-400">
                                                  {cDate}
                                                </span>
                                              </li>
                                            );
                                          })}
                                        </ul>
                                      ) : null}
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          ) : null}

                          {/* Created Repositories */}
                          {month.createdRepos.length > 0 ? (
                            <div className="p-4 sm:p-5">
                              <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                                {t.createdRepos[lang].replace(
                                  "{repos}",
                                  String(month.createdRepos.length)
                                )}
                              </p>

                              <ul className="mt-2.5 space-y-2">
                                {month.createdRepos.map((cr) => {
                                  const createdDate = new Date(
                                    cr.createdAt
                                  ).toLocaleDateString(
                                    lang === "id" ? "id-ID" : "en-US",
                                    { day: "numeric", month: "short" }
                                  );
                                  return (
                                    <li
                                      key={cr.repoName}
                                      className="flex flex-wrap items-center justify-between gap-2 text-xs"
                                    >
                                      <a
                                        href={cr.repoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 font-mono font-semibold text-zinc-950 hover:underline dark:text-white"
                                      >
                                        <span>{cr.repoName}</span>
                                        <ArrowUpRight className="h-3 w-3 text-zinc-400" />
                                      </a>
                                      <div className="flex items-center gap-2.5 font-mono text-[11px]">
                                        {cr.language ? (
                                          <span className="text-zinc-700 dark:text-zinc-300">
                                            {cr.language}
                                          </span>
                                        ) : null}
                                        <span className="text-zinc-500 tabular-nums dark:text-zinc-400">
                                          {createdDate}
                                        </span>
                                      </div>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          ) : null}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right 2 Cols: Monochrome Glass Year Tabs */}
          <div className="flex flex-row flex-wrap gap-1.5 lg:col-span-2 lg:flex-col">
            {years.map((yr) => {
              const active = yr === selectedYear;
              const yrCount = data?.yearTotals?.[yr];
              return (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setSelectedYear(yr)}
                  className={`flex items-center justify-between gap-2 rounded-lg px-3.5 py-2 text-left font-mono text-xs font-medium tabular-nums transition-colors ${
                    active
                      ? "bg-zinc-950 text-white shadow-xs dark:bg-white dark:text-zinc-950"
                      : "glass-chip text-zinc-700 hover:border-zinc-900/30 hover:text-zinc-950 dark:text-zinc-300 dark:hover:border-white/30 dark:hover:text-white"
                  }`}
                >
                  <span>{yr}</span>
                  {typeof yrCount === "number" ? (
                    <span
                      className={`text-[11px] ${
                        active
                          ? "text-zinc-300 dark:text-zinc-600"
                          : "text-zinc-500 dark:text-zinc-400"
                      }`}
                    >
                      {yrCount}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}

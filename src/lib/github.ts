export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface CommitSummaryItem {
  sha: string;
  shortSha: string;
  message: string;
  date: string;
  url: string;
}

export interface RepoCommitGroup {
  repoName: string;
  repoUrl: string;
  language: string | null;
  commitCount: number;
  commits: CommitSummaryItem[];
}

export interface CreatedRepoItem {
  repoName: string;
  repoUrl: string;
  language: string | null;
  createdAt: string;
}

export interface MonthlyContributionGroup {
  monthKey: string; // YYYY-MM
  year: number;
  monthIndex: number; // 0..11
  totalCommits: number;
  repoCommits: RepoCommitGroup[];
  createdRepos: CreatedRepoItem[];
}

export interface GitHubContributionPayload {
  username: string;
  year: number;
  availableYears: number[];
  yearTotals: Record<number, number>;
  allTimeTotal: number;
  totalContributions: number;
  publicTrackedCount: number;
  privateContributionsCount: number;
  days: ContributionDay[];
  monthlyActivity: MonthlyContributionGroup[];
  source: "graphql" | "public-html";
}

const GITHUB_USERNAME = "KhoirulFazri";
const START_YEAR = 2023;

export function getAvailableYears(nowYear = new Date().getFullYear()): number[] {
  const topYear = Math.max(nowYear, 2026);
  const years: number[] = [];
  for (let y = topYear; y >= START_YEAR; y--) {
    years.push(y);
  }
  return years;
}

export function parseGitHubContributionsHtml(html: string): {
  totalContributions: number;
  days: ContributionDay[];
} {
  const tooltipCounts = new Map<string, number>();
  const tooltipRegex = /<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/gi;
  let tipMatch: RegExpExecArray | null;
  while ((tipMatch = tooltipRegex.exec(html)) !== null) {
    const targetId = tipMatch[1];
    const text = tipMatch[2].replace(/<[^>]+>/g, "").trim();
    const numMatch = /^([\d,]+)\s+contributions?\b/i.exec(text);
    tooltipCounts.set(targetId, numMatch ? Number(numMatch[1].replace(/,/g, "")) : 0);
  }

  const days: ContributionDay[] = [];
  const tdRegex = /<td\b[^>]*\bdata-date="\d{4}-\d{2}-\d{2}"[^>]*>/gi;
  let tdMatch: RegExpExecArray | null;
  while ((tdMatch = tdRegex.exec(html)) !== null) {
    const tag = tdMatch[0];
    const dateMatch = /\bdata-date="(\d{4}-\d{2}-\d{2})"/.exec(tag);
    if (!dateMatch) continue;

    const levelMatch = /\bdata-level="([0-4])"/.exec(tag);
    const idMatch = /\bid="([^"]+)"/.exec(tag);
    const rawLevel = levelMatch ? Number(levelMatch[1]) : 0;
    const level = (rawLevel >= 0 && rawLevel <= 4 ? rawLevel : 0) as 0 | 1 | 2 | 3 | 4;

    let count = idMatch ? (tooltipCounts.get(idMatch[1]) ?? 0) : 0;
    // shortcut: fallback estimate only if GitHub omits <tool-tip> elements in future markup
    if (count === 0 && level > 0 && !tooltipCounts.size) {
      count = level;
    }

    days.push({ date: dateMatch[1], count, level });
  }

  days.sort((a, b) => a.date.localeCompare(b.date));

  const headingMatch =
    /<h2\b[^>]*\bid="js-contribution-activity-description"[^>]*>([\s\S]*?)<\/h2>/i.exec(html);
  let totalContributions = 0;
  if (headingMatch) {
    const numMatch = /([\d,]+)\s+contributions?/i.exec(headingMatch[1]);
    if (numMatch) {
      totalContributions = Number(numMatch[1].replace(/,/g, ""));
    }
  }
  if (!totalContributions && days.length > 0) {
    totalContributions = days.reduce((acc, d) => acc + d.count, 0);
  }

  return { totalContributions, days };
}

const GQL_LEVEL_MAP: Record<string, 0 | 1 | 2 | 3 | 4> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

async function fetchYearCalendarHtml(
  year: number,
  bypassCache: boolean
): Promise<{ totalContributions: number; days: ContributionDay[] }> {
  const res = await fetch(
    `https://github.com/users/${GITHUB_USERNAME}/contributions?from=${year}-01-01&to=${year}-12-31`,
    {
      headers: {
        "X-Requested-With": "XMLHttpRequest",
        "User-Agent": "KhoirulFazri-Portfolio",
      },
      ...(bypassCache ? { cache: "no-store" as const } : { next: { revalidate: 900 } }),
    }
  );
  if (!res.ok) {
    throw new Error(`GitHub contributions request failed with HTTP ${res.status}`);
  }
  const html = await res.text();
  return parseGitHubContributionsHtml(html);
}

async function fetchYearCalendarGraphQL(
  year: number,
  token: string,
  bypassCache: boolean
): Promise<{ totalContributions: number; days: ContributionDay[] } | null> {
  const query = `
    query($login: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $login) {
        contributionsCollection(from: $from, to: $to) {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "KhoirulFazri-Portfolio",
    },
    body: JSON.stringify({
      query,
      variables: {
        login: GITHUB_USERNAME,
        from: `${year}-01-01T00:00:00Z`,
        to: `${year}-12-31T23:59:59Z`,
      },
    }),
    ...(bypassCache ? { cache: "no-store" as const } : { next: { revalidate: 900 } }),
  });

  if (!res.ok) return null;
  const json = await res.json();
  const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!cal) return null;

  const days: ContributionDay[] = [];
  for (const week of cal.weeks ?? []) {
    for (const d of week.contributionDays ?? []) {
      days.push({
        date: d.date,
        count: d.contributionCount ?? 0,
        level: GQL_LEVEL_MAP[d.contributionLevel] ?? 0,
      });
    }
  }
  days.sort((a, b) => a.date.localeCompare(b.date));
  return {
    totalContributions: cal.totalContributions ?? 0,
    days,
  };
}

interface RawGitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  language: string | null;
  created_at: string;
  pushed_at: string;
  fork: boolean;
  private?: boolean;
}

interface RawGitHubCommit {
  sha: string;
  html_url: string;
  commit: {
    message: string;
    author: {
      name: string;
      date: string;
    };
  };
  author?: {
    login?: string;
  } | null;
}

async function fetchRepoCommitsForYear(
  repoFullName: string,
  year: number,
  headers: Record<string, string>,
  bypassCache: boolean
): Promise<CommitSummaryItem[]> {
  const since = `${year}-01-01T00:00:00Z`;
  const until = `${year}-12-31T23:59:59Z`;
  const commits: CommitSummaryItem[] = [];

  for (let page = 1; page <= 3; page++) {
    const url = `https://api.github.com/repos/${repoFullName}/commits?author=${GITHUB_USERNAME}&since=${since}&until=${until}&per_page=100&page=${page}`;
    const res = await fetch(url, {
      headers,
      ...(bypassCache ? { cache: "no-store" as const } : { next: { revalidate: 900 } }),
    });
    if (!res.ok) break;
    const raw = (await res.json()) as RawGitHubCommit[];
    if (!Array.isArray(raw) || raw.length === 0) break;

    for (const item of raw) {
      const firstLine = (item.commit?.message || "Update").split("\n")[0].trim();
      commits.push({
        sha: item.sha,
        shortSha: item.sha.slice(0, 7),
        message: firstLine,
        date: item.commit?.author?.date || `${year}-01-01T00:00:00Z`,
        url: item.html_url,
      });
    }

    if (raw.length < 100) break;
  }

  return commits;
}

async function fetchCompleteMonthlyActivity(
  year: number,
  token: string,
  bypassCache: boolean
): Promise<{ monthlyActivity: MonthlyContributionGroup[]; publicTrackedCount: number }> {
  const headers: Record<string, string> = {
    "User-Agent": "KhoirulFazri-Portfolio",
    Accept: "application/vnd.github+json",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const reposRes = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`,
    {
      headers,
      ...(bypassCache ? { cache: "no-store" as const } : { next: { revalidate: 900 } }),
    }
  );

  if (!reposRes.ok) {
    return { monthlyActivity: [], publicTrackedCount: 0 };
  }

  const allPublicRepos = ((await reposRes.json()) as RawGitHubRepo[]).filter(
    (r) => !r.fork && !r.private
  );

  const monthMap = new Map<string, MonthlyContributionGroup>();
  const ensureMonth = (monthKey: string): MonthlyContributionGroup => {
    let group = monthMap.get(monthKey);
    if (!group) {
      const [yStr, mStr] = monthKey.split("-");
      group = {
        monthKey,
        year: Number(yStr),
        monthIndex: Number(mStr) - 1,
        totalCommits: 0,
        repoCommits: [],
        createdRepos: [],
      };
      monthMap.set(monthKey, group);
    }
    return group;
  };

  let publicTrackedCount = 0;

  // Record every public repository created in this year
  for (const repo of allPublicRepos) {
    if (repo.created_at?.startsWith(String(year))) {
      const monthKey = repo.created_at.slice(0, 7);
      const group = ensureMonth(monthKey);
      group.createdRepos.push({
        repoName: repo.full_name,
        repoUrl: repo.html_url,
        language: repo.language,
        createdAt: repo.created_at,
      });
      publicTrackedCount += 1;
    }
  }

  // Fetch ALL authored commits across every public repo active in or after this year
  const candidateRepos = allPublicRepos.filter((repo) => {
    const createdY = Number(repo.created_at?.slice(0, 4) || 0);
    const pushedY = Number(repo.pushed_at?.slice(0, 4) || 0);
    return createdY <= year && pushedY >= year;
  });

  const commitsPerRepo = await Promise.all(
    candidateRepos.map(async (repo) => ({
      repo,
      commits: await fetchRepoCommitsForYear(repo.full_name, year, headers, bypassCache),
    }))
  );

  for (const { repo, commits } of commitsPerRepo) {
    if (commits.length === 0) continue;
    publicTrackedCount += commits.length;

    const byMonth = new Map<string, CommitSummaryItem[]>();
    for (const c of commits) {
      const mKey = c.date.slice(0, 7);
      const arr = byMonth.get(mKey) ?? [];
      arr.push(c);
      byMonth.set(mKey, arr);
    }

    for (const [mKey, monthCommits] of byMonth.entries()) {
      monthCommits.sort((a, b) => b.date.localeCompare(a.date));
      const group = ensureMonth(mKey);
      group.totalCommits += monthCommits.length;
      group.repoCommits.push({
        repoName: repo.full_name,
        repoUrl: repo.html_url,
        language: repo.language,
        commitCount: monthCommits.length,
        commits: monthCommits,
      });
    }
  }

  const monthlyActivity = Array.from(monthMap.values())
    .map((group) => ({
      ...group,
      repoCommits: group.repoCommits.sort((a, b) => b.commitCount - a.commitCount),
      createdRepos: group.createdRepos.sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    }))
    .sort((a, b) => b.monthKey.localeCompare(a.monthKey));

  return { monthlyActivity, publicTrackedCount };
}

export async function fetchGitHubContributionData(
  yearParam?: number,
  bypassCache = false
): Promise<GitHubContributionPayload> {
  const availableYears = getAvailableYears();
  const year =
    yearParam && availableYears.includes(yearParam) ? yearParam : availableYears[0];
  const token = process.env.GITHUB_TOKEN?.trim() || "";

  let source: "graphql" | "public-html" = "public-html";

  // Fetch all years' totals in parallel so year buttons and all-time counter show complete counts
  const perYearResults = await Promise.all(
    availableYears.map(async (yr) => {
      if (token) {
        const gql = await fetchYearCalendarGraphQL(yr, token, bypassCache);
        if (gql) {
          if (yr === year) source = "graphql";
          return { yr, data: gql };
        }
      }
      const htmlData = await fetchYearCalendarHtml(yr, bypassCache);
      return { yr, data: htmlData };
    })
  );

  const yearTotals: Record<number, number> = {};
  let allTimeTotal = 0;
  let activeCalendar: { totalContributions: number; days: ContributionDay[] } = {
    totalContributions: 0,
    days: [],
  };

  for (const item of perYearResults) {
    yearTotals[item.yr] = item.data.totalContributions;
    allTimeTotal += item.data.totalContributions;
    if (item.yr === year) {
      activeCalendar = item.data;
    }
  }

  const { monthlyActivity, publicTrackedCount } = await fetchCompleteMonthlyActivity(
    year,
    token,
    bypassCache
  );

  const privateContributionsCount = Math.max(
    0,
    activeCalendar.totalContributions - publicTrackedCount
  );

  return {
    username: GITHUB_USERNAME,
    year,
    availableYears,
    yearTotals,
    allTimeTotal,
    totalContributions: activeCalendar.totalContributions,
    publicTrackedCount,
    privateContributionsCount,
    days: activeCalendar.days,
    monthlyActivity,
    source,
  };
}

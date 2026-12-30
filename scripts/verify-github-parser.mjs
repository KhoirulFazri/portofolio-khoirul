import assert from "node:assert/strict";

// Mirror of parseGitHubContributionsHtml logic for regression self-check
function parseGitHubContributionsHtml(html) {
  const tooltipCounts = new Map();
  const tooltipRegex = /<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/gi;
  let tipMatch;
  while ((tipMatch = tooltipRegex.exec(html)) !== null) {
    const targetId = tipMatch[1];
    const text = tipMatch[2].replace(/<[^>]+>/g, "").trim();
    const numMatch = /^([\d,]+)\s+contributions?\b/i.exec(text);
    tooltipCounts.set(targetId, numMatch ? Number(numMatch[1].replace(/,/g, "")) : 0);
  }

  const days = [];
  const tdRegex = /<td\b[^>]*\bdata-date="\d{4}-\d{2}-\d{2}"[^>]*>/gi;
  let tdMatch;
  while ((tdMatch = tdRegex.exec(html)) !== null) {
    const tag = tdMatch[0];
    const dateMatch = /\bdata-date="(\d{4}-\d{2}-\d{2})"/.exec(tag);
    if (!dateMatch) continue;
    const levelMatch = /\bdata-level="([0-4])"/.exec(tag);
    const idMatch = /\bid="([^"]+)"/.exec(tag);
    const level = levelMatch ? Number(levelMatch[1]) : 0;
    const count = idMatch ? (tooltipCounts.get(idMatch[1]) ?? 0) : 0;
    days.push({ date: dateMatch[1], count, level });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));

  const headingMatch =
    /<h2\b[^>]*\bid="js-contribution-activity-description"[^>]*>([\s\S]*?)<\/h2>/i.exec(html);
  let totalContributions = 0;
  if (headingMatch) {
    const numMatch = /([\d,]+)\s+contributions?/i.exec(headingMatch[1]);
    if (numMatch) totalContributions = Number(numMatch[1].replace(/,/g, ""));
  }
  return { totalContributions, days };
}

const sampleHtml = `
<h2 id="js-contribution-activity-description">78 contributions in 2026</h2>
<td data-date="2026-12-29" id="day-2" data-level="4" class="ContributionCalendar-day"></td>
<td id="day-1" data-level="0" data-date="2026-01-01" class="ContributionCalendar-day"></td>
<tool-tip for="day-1">No contributions on January 1st.</tool-tip>
<tool-tip for="day-2">14 contributions on December 29th.</tool-tip>
`;

const parsed = parseGitHubContributionsHtml(sampleHtml);
assert.equal(parsed.totalContributions, 78);
assert.equal(parsed.days.length, 2);
assert.deepEqual(parsed.days[0], { date: "2026-01-01", count: 0, level: 0 });
assert.deepEqual(parsed.days[1], { date: "2026-12-29", count: 14, level: 4 });
console.log("PASS: GitHub contribution parser self-check");

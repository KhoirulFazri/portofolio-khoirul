import { NextRequest, NextResponse } from "next/server";
import { metric } from "@vercel/functions";
import { fetchGitHubContributionData } from "@/lib/github";

export async function GET(request: NextRequest) {
  const startedAt = performance.now();
  const yearParam = request.nextUrl.searchParams.get("year");
  const refresh = request.nextUrl.searchParams.get("refresh") === "1";
  const parsedYear = yearParam ? Number.parseInt(yearParam, 10) : undefined;

  try {
    const payload = await fetchGitHubContributionData(
      Number.isFinite(parsedYear) ? parsedYear : undefined,
      refresh
    );
    metric("github.contributions.fetch", 1, {
      outcome: "success",
      source: payload.source,
    });
    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": refresh
          ? "no-store"
          : "public, s-maxage=900, stale-while-revalidate=1800",
      },
    });
  } catch (error) {
    metric("github.contributions.fetch", 1, { outcome: "error" });
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to load GitHub contributions",
      },
      { status: 502 }
    );
  } finally {
    metric("github.contributions.duration_ms", performance.now() - startedAt);
  }
}

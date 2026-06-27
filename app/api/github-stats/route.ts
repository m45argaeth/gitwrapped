// /api/github-stats — fetches and aggregates GitHub data for a given year
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { fetchAllGitHubData } from "@/lib/github";
import { calculateAllStats, generateShareId } from "@/lib/stats";
import type { WrappedStats } from "@/types";

// Simple in-memory cache (resets on serverless cold start)
const cache = new Map<string, { data: WrappedStats; timestamp: number }>();
const CACHE_TTL = 60 * 60 * 1000; // 1 hour

export async function GET(request: NextRequest) {
  try {
    // Check authentication
    const session = await auth();
    if (!session?.user || !(session as any).accessToken) {
      return NextResponse.json(
        { error: "Not authenticated. Please sign in first." },
        { status: 401 }
      );
    }

    const token = (session as any).accessToken as string;
    const username = session.user.name || session.user.email || "";

    // Parse year parameter
    const yearParam = request.nextUrl.searchParams.get("year");
    const currentYear = new Date().getFullYear();
    const year = yearParam ? parseInt(yearParam, 10) : currentYear;

    if (isNaN(year) || year < 2008 || year > currentYear) {
      return NextResponse.json(
        { error: `Invalid year. Must be between 2008 and ${currentYear}.` },
        { status: 400 }
      );
    }

    // Check cache
    const cacheKey = `${username}:${year}`;
    const cached = cache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      return NextResponse.json(cached.data);
    }

    // Fetch all GitHub data
    const rawData = await fetchAllGitHubData(token, username, year);

    // Aggregate stats
    const stats = calculateAllStats(rawData, year);

    // Cache the result
    cache.set(cacheKey, { data: stats, timestamp: Date.now() });

    return NextResponse.json(stats);
  } catch (error: any) {
    // Handle specific errors
    if (error.message?.startsWith("RATE_LIMIT:")) {
      const minutes = parseInt(error.message.split(":")[1], 10);
      return NextResponse.json(
        {
          error: "rate_limit",
          message: `Slow down, speed demon. GitHub rate limit hit. Try again in ${minutes} minute${minutes > 1 ? "s" : ""}.`,
          retryAfter: minutes,
        },
        { status: 429 }
      );
    }

    console.error("GitHub stats error:", error);
    return NextResponse.json(
      { error: "internal", message: "Something went wrong. Not your fault. Hit retry." },
      { status: 500 }
    );
  }
}

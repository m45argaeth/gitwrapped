// Stats Aggregation — transforms raw GitHub data into WrappedStats
import type { RawGitHubData, WrappedStats, Persona, PersonaType } from "@/types";
import { determinePersona } from "./persona";

export function calculateAllStats(raw: RawGitHubData, year: number): WrappedStats {
  const { profile, commits, prs, languages, streaks, repos } = raw;

  // Find most productive hour
  const productiveHour = commits.commitsByHour.indexOf(
    Math.max(...commits.commitsByHour)
  );

  // Find most productive day
  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const productiveDay = dayNames[commits.commitsByDay.indexOf(
    Math.max(...commits.commitsByDay)
  )];

  // Calculate commit percentile (rough estimate based on total commits)
  const commitPercentile = calculatePercentile(commits.totalCommits);

  // Determine persona
  const persona = determinePersona({
    commitsByHour: commits.commitsByHour,
    commitsByDay: commits.commitsByDay,
    prAcceptanceRate: prs.acceptanceRate,
    mergedPRs: prs.mergedPRs,
    totalPRs: prs.totalPRs,
  });

  return {
    year,
    profile,
    totalCommits: commits.totalCommits,
    commitPercentile,
    topLanguages: languages.topLanguages,
    productiveHour,
    productiveDay,
    longestStreak: streaks.longestStreak,
    prStats: prs,
    persona,
    topRepo: repos.topRepo,
    totalRepos: repos.totalRepos,
  };
}

function calculatePercentile(commits: number): number {
  // Rough percentile estimates based on typical GitHub activity
  // Source: GitHub Octoverse data + common distributions
  if (commits >= 2000) return 99;
  if (commits >= 1000) return 95;
  if (commits >= 500) return 90;
  if (commits >= 300) return 80;
  if (commits >= 200) return 70;
  if (commits >= 100) return 60;
  if (commits >= 50) return 50;
  if (commits >= 20) return 30;
  if (commits >= 10) return 20;
  if (commits >= 5) return 10;
  return 5;
}

export function generateShareId(): string {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < 8; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
}

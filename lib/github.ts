// GitHub API Client — server-side data fetching
import type { GitHubProfile, CommitData, PRData, LanguageData, StreakData, RepoData, RawGitHubData } from "@/types";

const GITHUB_API = "https://api.github.com";

async function ghFetch<T>(endpoint: string, token: string): Promise<T> {
  const res = await fetch(`${GITHUB_API}${endpoint}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    next: { revalidate: 3600 }, // Cache 1 hour
  });

  if (res.status === 403) {
    const resetTime = res.headers.get("X-RateLimit-Reset");
    const minutes = resetTime
      ? Math.ceil((Number(resetTime) * 1000 - Date.now()) / 60000)
      : 60;
    throw new Error(`RATE_LIMIT:${minutes}`);
  }

  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }

  return res.json() as Promise<T>;
}

// Paginated fetch — loops until all pages consumed
async function ghFetchPaginated<T = any>(endpoint: string, token: string, maxPages = 10): Promise<T[]> {
  const results: T[] = [];
  let page = 1;

  while (page <= maxPages) {
    const separator = endpoint.includes("?") ? "&" : "?";
    const res = await fetch(`${GITHUB_API}${endpoint}${separator}per_page=100&page=${page}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
      },
    });

    if (res.status === 403) {
      const resetTime = res.headers.get("X-RateLimit-Reset");
      const minutes = resetTime
        ? Math.ceil((Number(resetTime) * 1000 - Date.now()) / 60000)
        : 60;
      throw new Error(`RATE_LIMIT:${minutes}`);
    }

    if (!res.ok) break;

    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) break;
    results.push(...data);
    if (data.length < 100) break;
    page++;
  }

  return results;
}

export async function getUserProfile(token: string): Promise<GitHubProfile> {
  const data = await ghFetch<any>("/user", token);
  return {
    login: data.login,
    name: data.name || data.login,
    avatar_url: data.avatar_url,
    bio: data.bio || "",
    public_repos: data.public_repos,
    followers: data.followers,
    following: data.following,
  };
}

export async function getUserRepos(token: string): Promise<any[]> {
  return ghFetchPaginated("/user/repos?sort=updated&direction=desc", token);
}

export async function getAllCommits(
  token: string,
  username: string,
  year: number
): Promise<CommitData> {
  const repos = await getUserRepos(token);
  const startDate = `${year}-01-01T00:00:00Z`;
  const endDate = `${year}-12-31T23:59:59Z`;

  const commitsByHour = new Array(24).fill(0);
  const commitsByDay = new Array(7).fill(0);
  const commitsByDate: Record<string, number> = {};
  let totalCommits = 0;

  // Fetch commits from each repo in parallel (limit concurrency)
  const batchSize = 5;
  for (let i = 0; i < repos.length; i += batchSize) {
    const batch = repos.slice(i, i + batchSize);
    const results = await Promise.allSettled(
      batch.map(async (repo: any) => {
        try {
          const commits = await ghFetchPaginated(
            `/repos/${repo.full_name}/commits?author=${username}&since=${startDate}&until=${endDate}`,
            token,
            5
          );
          return commits;
        } catch {
          return [];
        }
      })
    );

    for (const result of results) {
      if (result.status === "fulfilled") {
        for (const commit of result.value) {
          const c = commit as any;
          const date = new Date(c.commit?.author?.date || c.commit?.committer?.date);
          if (isNaN(date.getTime())) continue;

          totalCommits++;
          const hour = date.getUTCHours();
          const day = date.getUTCDay();
          const dateStr = date.toISOString().split("T")[0];

          commitsByHour[hour]++;
          commitsByDay[day]++;
          commitsByDate[dateStr] = (commitsByDate[dateStr] || 0) + 1;
        }
      }
    }
  }

  return { totalCommits, commitsByHour, commitsByDay, commitsByDate };
}

export async function getPRs(
  token: string,
  username: string,
  year: number
): Promise<PRData> {
  const startDate = `${year}-01-01`;
  const endDate = `${year}-12-31`;

  // Search PRs authored by user
  const query = `author:${username} created:${startDate}..${endDate} type:pr`;
  const data = await ghFetch<any>(
    `/search/issues?q=${encodeURIComponent(query)}&per_page=100`,
    token
  );

  const allPRs = data.items || [];
  const totalPRs = data.total_count || allPRs.length;
  const mergedPRs = allPRs.filter((pr: any) => pr.pull_request?.merged_at).length;
  const closedPRs = allPRs.filter((pr: any) => pr.state === "closed" && !pr.pull_request?.merged_at).length;
  const openPRs = allPRs.filter((pr: any) => pr.state === "open").length;
  const acceptanceRate = totalPRs > 0 ? Math.round((mergedPRs / totalPRs) * 100) : 0;

  return { totalPRs, mergedPRs, closedPRs, openPRs, acceptanceRate };
}

export async function getLanguages(token: string): Promise<LanguageData> {
  const repos = await getUserRepos(token);
  const languageBytes: Record<string, number> = {};

  const batchSize = 5;
  for (let i = 0; i < Math.min(repos.length, 30); i += batchSize) {
    const batch = repos.slice(i, i + batchSize);
    const results = await Promise.allSettled(
      batch.map(async (repo: any) => {
        try {
          return await ghFetch<Record<string, number>>(
            `/repos/${repo.full_name}/languages`,
            token
          );
        } catch {
          return {};
        }
      })
    );

    for (const result of results) {
      if (result.status === "fulfilled") {
        for (const [lang, bytes] of Object.entries(result.value)) {
          languageBytes[lang] = (languageBytes[lang] || 0) + (bytes as number);
        }
      }
    }
  }

  const totalBytes = Object.values(languageBytes).reduce((a, b) => a + b, 0);
  const sorted = Object.entries(languageBytes)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 8);

  const languageColors: Record<string, string> = {
    JavaScript: "#f1e05a",
    TypeScript: "#3178c6",
    Python: "#3572A5",
    Java: "#b07219",
    "C++": "#f34b7d",
    C: "#555555",
    Go: "#00ADD8",
    Rust: "#dea584",
    Ruby: "#701516",
    PHP: "#4F5D95",
    Swift: "#F05138",
    Kotlin: "#A97BFF",
    Dart: "#00B4AB",
    Shell: "#89e051",
    HTML: "#e34c26",
    CSS: "#563d7c",
    Vue: "#41b883",
    Svelte: "#ff3e00",
  };

  const topLanguages = sorted.map(([name, bytes]) => ({
    name,
    percentage: totalBytes > 0 ? Math.round((bytes / totalBytes) * 100) : 0,
    color: languageColors[name] || "#8b8b8b",
  }));

  return { languages: languageBytes, topLanguages };
}

export async function getStreaks(
  token: string,
  username: string,
  year: number
): Promise<StreakData> {
  // We already have commitsByDate from getAllCommits, but this can be called independently
  const commits = await getAllCommits(token, username, year);
  return calculateStreaks(commits.commitsByDate, year);
}

export function calculateStreaks(
  commitsByDate: Record<string, number>,
  year: number
): StreakData {
  let longestStreak = 0;
  let currentStreak = 0;
  let longestStart = "";
  let longestEnd = "";
  let tempStart = "";

  const start = new Date(`${year}-01-01`);
  const end = new Date(`${year}-12-31`);
  const today = new Date();
  const checkEnd = end < today ? end : today;

  for (let d = new Date(start); d <= checkEnd; d.setDate(d.getDate() + 1)) {
    const dateStr = d.toISOString().split("T")[0];
    const hasCommit = (commitsByDate[dateStr] || 0) > 0;

    if (hasCommit) {
      if (currentStreak === 0) tempStart = dateStr;
      currentStreak++;
      if (currentStreak > longestStreak) {
        longestStreak = currentStreak;
        longestStart = tempStart;
        longestEnd = dateStr;
      }
    } else {
      currentStreak = 0;
    }
  }

  return {
    longestStreak,
    currentStreak,
    longestStreakStart: longestStart,
    longestStreakEnd: longestEnd,
  };
}

export async function getTopRepo(
  token: string,
  username: string,
  year: number
): Promise<RepoData> {
  const repos = await getUserRepos(token);
  const startDate = `${year}-01-01T00:00:00Z`;
  const endDate = `${year}-12-31T23:59:59Z`;

  let topRepo = { name: "", commits: 0, owner: username };
  let totalRepos = 0;

  const batchSize = 5;
  for (let i = 0; i < repos.length; i += batchSize) {
    const batch = repos.slice(i, i + batchSize);
    const results = await Promise.allSettled(
      batch.map(async (repo: any) => {
        try {
          const commits = await ghFetchPaginated(
            `/repos/${repo.full_name}/commits?author=${username}&since=${startDate}&until=${endDate}`,
            token,
            5
          );
          return { name: repo.name, commits: commits.length, owner: repo.owner?.login || username };
        } catch {
          return { name: repo.name, commits: 0, owner: repo.owner?.login || username };
        }
      })
    );

    for (const result of results) {
      if (result.status === "fulfilled" && result.value.commits > 0) {
        totalRepos++;
        if (result.value.commits > topRepo.commits) {
          topRepo = result.value;
        }
      }
    }
  }

  return { topRepo, totalRepos };
}

export async function fetchAllGitHubData(
  token: string,
  username: string,
  year: number
): Promise<RawGitHubData> {
  // Fetch profile first (needed for username)
  const profile = await getUserProfile(token);

  // Fetch everything else in parallel
  const [commits, prs, languages, topRepoData] = await Promise.all([
    getAllCommits(token, username, year),
    getPRs(token, username, year),
    getLanguages(token),
    getTopRepo(token, username, year),
  ]);

  const streaks = calculateStreaks(commits.commitsByDate, year);

  return {
    profile,
    commits,
    prs,
    languages,
    streaks,
    repos: topRepoData,
  };
}

// GitWrapped Type Definitions

export interface GitHubProfile {
  login: string;
  name: string;
  avatar_url: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
}

export interface CommitData {
  totalCommits: number;
  commitsByHour: number[]; // 24 entries, index = hour
  commitsByDay: number[]; // 7 entries, 0=Sun..6=Sat
  commitsByDate: Record<string, number>; // "2024-01-15" -> count
}

export interface PRData {
  totalPRs: number;
  mergedPRs: number;
  closedPRs: number;
  openPRs: number;
  acceptanceRate: number; // 0-100
}

export interface LanguageData {
  languages: Record<string, number>; // "JavaScript" -> bytes
  topLanguages: Array<{ name: string; percentage: number; color: string }>;
}

export interface StreakData {
  longestStreak: number;
  currentStreak: number;
  longestStreakStart: string;
  longestStreakEnd: string;
}

export interface RepoData {
  topRepo: {
    name: string;
    commits: number;
    owner: string;
  };
  totalRepos: number;
}

export interface RawGitHubData {
  profile: GitHubProfile;
  commits: CommitData;
  prs: PRData;
  languages: LanguageData;
  streaks: StreakData;
  repos: RepoData;
}

export type PersonaType =
  | "night-owl"
  | "early-bird"
  | "weekend-warrior"
  | "the-consistent"
  | "the-refactorer"
  | "the-shipmaster";

export interface Persona {
  type: PersonaType;
  title: string;
  description: string;
  emoji: string;
}

export interface WrappedStats {
  year: number;
  profile: GitHubProfile;
  totalCommits: number;
  commitPercentile: number;
  topLanguages: Array<{ name: string; percentage: number; color: string }>;
  productiveHour: number;
  productiveDay: string;
  longestStreak: number;
  prStats: PRData;
  persona: Persona;
  topRepo: RepoData["topRepo"];
  totalRepos: number;
}

export type SlideType =
  | "total-commits"
  | "top-languages"
  | "productive-hours"
  | "productive-day"
  | "longest-streak"
  | "pr-stats"
  | "code-personality"
  | "top-repo";

export interface SlideConfig {
  type: SlideType;
  accentColor: string;
  gradientFrom: string;
  gradientTo: string;
}

export const SLIDE_CONFIGS: SlideConfig[] = [
  {
    type: "total-commits",
    accentColor: "#635bff",
    gradientFrom: "#635bff",
    gradientTo: "#00d4ff",
  },
  {
    type: "top-languages",
    accentColor: "#00d4ff",
    gradientFrom: "#00d4ff",
    gradientTo: "#635bff",
  },
  {
    type: "productive-hours",
    accentColor: "#ff6b6b",
    gradientFrom: "#ff6b6b",
    gradientTo: "#635bff",
  },
  {
    type: "productive-day",
    accentColor: "#27a644",
    gradientFrom: "#27a644",
    gradientTo: "#00d4ff",
  },
  {
    type: "longest-streak",
    accentColor: "#ff6b6b",
    gradientFrom: "#ff6b6b",
    gradientTo: "#ff9800",
  },
  {
    type: "pr-stats",
    accentColor: "#635bff",
    gradientFrom: "#635bff",
    gradientTo: "#27a644",
  },
  {
    type: "code-personality",
    accentColor: "#00d4ff",
    gradientFrom: "#00d4ff",
    gradientTo: "#ff6b6b",
  },
  {
    type: "top-repo",
    accentColor: "#635bff",
    gradientFrom: "#635bff",
    gradientTo: "#ff6b6b",
  },
];

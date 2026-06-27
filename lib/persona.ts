// Persona Determination — maps stats to developer personality types
import type { Persona, PersonaType } from "@/types";

interface PersonaInput {
  commitsByHour: number[];
  commitsByDay: number[];
  prAcceptanceRate: number;
  mergedPRs: number;
  totalPRs: number;
}

export function determinePersona(input: PersonaInput): Persona {
  const { commitsByHour, commitsByDay, prAcceptanceRate, mergedPRs, totalPRs } = input;

  // Calculate night commits (9 PM - 5 AM)
  const nightCommits = commitsByHour.slice(20).reduce((a, b) => a + b, 0) +
    commitsByHour.slice(0, 6).reduce((a, b) => a + b, 0);
  const totalCommits = commitsByHour.reduce((a, b) => a + b, 0);
  const nightRatio = totalCommits > 0 ? nightCommits / totalCommits : 0;

  // Calculate early morning commits (5 AM - 8 AM)
  const earlyCommits = commitsByHour.slice(5, 8).reduce((a, b) => a + b, 0);
  const earlyRatio = totalCommits > 0 ? earlyCommits / totalCommits : 0;

  // Calculate weekend commits
  const weekendCommits = commitsByDay[0] + commitsByDay[6]; // Sun + Sat
  const weekdayCommits = totalCommits - weekendCommits;
  const weekendRatio = totalCommits > 0 ? weekendCommits / totalCommits : 0;

  // Calculate consistency (how evenly distributed across days)
  const avgDaily = totalCommits / 7;
  const dayVariance = commitsByDay.reduce(
    (sum, count) => sum + Math.pow(count - avgDaily, 2), 0
  ) / 7;
  const dayStdDev = Math.sqrt(dayVariance);
  const consistencyScore = avgDaily > 0 ? 1 - (dayStdDev / avgDaily) : 0;

  // Decision tree for persona
  // Priority: Night Owl > Early Bird > Weekend Warrior > Refactorer > Shipmaster > Consistent

  if (nightRatio > 0.4) {
    return {
      type: "night-owl",
      title: "Night Owl",
      description: "Your best commits happen after 8 PM. The world sleeps, you ship. Coffee is your co-pilot and 2 AM is your prime time.",
      emoji: "🦉",
    };
  }

  if (earlyRatio > 0.25) {
    return {
      type: "early-bird",
      title: "Early Bird",
      description: "You commit before most people hit snooze. 5 AM GitHub notifications? That's you. The sunrise knows your name.",
      emoji: "🐦",
    };
  }

  if (weekendRatio > 0.4) {
    return {
      type: "weekend-warrior",
      title: "Weekend Warrior",
      description: "Monday to Friday is for meetings. Saturday and Sunday? That's when you actually write code. Your weekend graph is darker than your weekday one.",
      emoji: "⚔️",
    };
  }

  if (totalPRs > 10 && prAcceptanceRate >= 85) {
    return {
      type: "the-shipmaster",
      title: "The Shipmaster",
      description: "Your PRs get merged. Fast. High acceptance rate, low drama. You write code that reviewers approve on first read. Ship it.",
      emoji: "🚀",
    };
  }

  if (totalPRs > 5 && mergedPRs > 0) {
    // Check if many PRs relative to commits suggests refactoring
    const prToCommitRatio = totalCommits > 0 ? totalPRs / totalCommits : 0;
    if (prToCommitRatio > 0.05) {
      return {
        type: "the-refactorer",
        title: "The Refactorer",
        description: "You don't just write code — you rewrite it. Better. Cleaner. Your PRs are full of 'refactored X' and 'simplified Y'. The codebase thanks you.",
        emoji: "🔧",
      };
    }
  }

  // Default: The Consistent
  return {
    type: "the-consistent",
    title: "The Consistent",
    description: "Every day, same time, same energy. Your contribution graph is a perfect gradient. Boring? No. Reliable? Absolutely.",
    emoji: "📊",
  };
}

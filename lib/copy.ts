// GitWrapped Copywriting
// Voice: Fun, casual, Gen-Z dev energy. No fluff. Numbers do the talking.

export const COPY = {
  // ===== Landing Page =====
  landing: {
    heroTitle: "Your Year in Code",
    heroSubtitle: "See what you actually built this year. Not what you think you built.",
    cta: "Connect GitHub",
    ctaSubtext: "Takes 10 seconds. We only read your stats, not your code.",
    previewLabel: "Preview",
    features: [
      {
        title: "8 slides of you",
        description:
          "Commits, languages, streaks, PRs, and a personality type you didn't ask for.",
      },
      {
        title: "Share it",
        description:
          "Download as PNG or copy a link. Flex on LinkedIn. We won't judge.",
      },
      {
        title: "Any year",
        description:
          "2024? 2023? Go back and cringe at your past self. Growth is beautiful.",
      },
    ],
    footer: "Built by developers, for developers who like numbers.",
  },

  // ===== Stat Slides =====
  slides: {
    totalCommits: {
      label: "Total Commits",
      headline: (count: number) =>
        `You made ${count.toLocaleString()} commits this year.`,
      subtext: (count: number, percentile: number) =>
        percentile > 50
          ? `Top ${percentile}% of developers. Respect.`
          : `${count.toLocaleString()} commits. Every one of them mattered.`,
      funFact: (count: number) => {
        if (count > 1000) return "That's almost 3 commits a day. Do you sleep?";
        if (count > 500) return "A commit a day keeps the merge conflicts away.";
        if (count > 100) return "Solid output. Quality over quantity, right?";
        return "Starting small is still starting. Keep going.";
      },
    },

    topLanguages: {
      label: "Top Languages",
      headline: "Your toolkit",
      subtext: (top: string) =>
        `${top} dominated your year. No surprise there.`,
      funFact: (top: string, second: string) => {
        if (top === "JavaScript" && second === "TypeScript")
          return "JS then TS. The natural evolution of a developer who's been hurt before.";
        if (top === "Python")
          return "Python on top. You either do ML, automation, or both.";
        if (top === "Rust")
          return "Rust? You like pain and performance. We respect that.";
        return `${top} and ${second}. A solid combo.`;
      },
    },

    productiveHours: {
      label: "Productive Hours",
      headline: (hour: number) => {
        const ampm = hour >= 12 ? "PM" : "AM";
        const h = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
        return `${h} ${ampm} is your power hour.`;
      },
      subtext: (hour: number) => {
        if (hour >= 22 || hour <= 3)
          return "Late night coder. The repo is your therapy.";
        if (hour >= 5 && hour <= 8)
          return "Early bird. While others sleep, you ship.";
        if (hour >= 9 && hour <= 17)
          return "Business hours warrior. Professional and consistent.";
        return "Evening sessions. The sweet spot after dinner.";
      },
      funFact: (hour: number) => {
        if (hour >= 22 || hour <= 3)
          return "Your best code happens when the world is quiet.";
        if (hour >= 5 && hour <= 7)
          return "5 AM club member? Andrew Tate would be proud. (We're not.)";
        return "You and your IDE have a routine. It works.";
      },
    },

    productiveDay: {
      label: "Most Productive Day",
      headline: (day: string) => `${day} is your day.`,
      subtext: (day: string) => {
        if (day === "Saturday" || day === "Sunday")
          return "Weekend warrior. Day jobs are just side quests.";
        if (day === "Monday")
          return "Monday motivation isn't a meme for you. It's a lifestyle.";
        return `Every ${day}, you show up. Consistency wins.`;
      },
      funFact: (day: string) => {
        if (day === "Saturday" || day === "Sunday")
          return "Your weekend GitHub graph is darker than your weekday one.";
        return `If ${day} was a person, they'd be your work bestie.`;
      },
    },

    longestStreak: {
      label: "Longest Streak",
      headline: (days: number) =>
        `${days} days straight. No breaks.`,
      subtext: (days: number) => {
        if (days >= 30) return "A whole month. That's not a streak, that's a habit.";
        if (days >= 14) return "Two weeks of pure consistency. Built different.";
        if (days >= 7) return "A full week. The commit calendar feared you.";
        return "Every streak starts with one day.";
      },
      funFact: (days: number) => {
        if (days >= 30) return "Your GitHub contribution graph looked like a green wall.";
        if (days >= 14) return "You coded through weekends. Dedication or obsession?";
        return `${days} days. Not a single "I'll do it tomorrow."`;
      },
    },

    prStats: {
      label: "Pull Request Stats",
      headline: (total: number, merged: number) =>
        `${total} PRs opened. ${merged} merged.`,
      subtext: (rate: number) => {
        if (rate >= 90)
          return `${rate}% acceptance rate. Code reviewers love you.`;
        if (rate >= 70)
          return `${rate}% merged. You iterate fast and ship often.`;
        return `${rate}% acceptance rate. The feedback loop is where growth happens.`;
      },
      funFact: (rate: number) => {
        if (rate >= 95)
          return "Your PRs get merged so fast, reviewers barely read them.";
        if (rate >= 80)
          return "Higher acceptance rate than most job applications.";
        return "Every closed PR taught you something. Even the rejected ones.";
      },
    },

    codePersonality: {
      label: "Code Personality",
      headline: (persona: string) => `You are: ${persona}`,
    },

    topRepo: {
      label: "Top Repository",
      headline: (repo: string, commits: number) =>
        `Your home base: ${repo}`,
      subtext: (repo: string, commits: number) =>
        `${commits} commits to ${repo}. That's dedication.`,
      funFact: (commits: number) => {
        if (commits >= 200)
          return "You basically lived in this repo. Rent-free.";
        if (commits >= 100)
          return "100+ commits. This repo knows your name.";
        return "This repo got the most love this year.";
      },
    },
  },

  // ===== Personas =====
  personas: {
    "night-owl": {
      title: "Night Owl",
      description:
        "Your best commits happen after 8 PM. The world sleeps, you ship. Coffee is your co-pilot and 2 AM is your prime time.",
      emoji: "🦉",
    },
    "early-bird": {
      title: "Early Bird",
      description:
        "You commit before most people hit snooze. 5 AM GitHub notifications? That's you. The sunrise knows your name.",
      emoji: "🐦",
    },
    "weekend-warrior": {
      title: "Weekend Warrior",
      description:
        "Monday to Friday is for meetings. Saturday and Sunday? That's when you actually write code. Your weekend graph is darker than your weekday one.",
      emoji: "⚔️",
    },
    "the-consistent": {
      title: "The Consistent",
      description:
        "Every day, same time, same energy. Your contribution graph is a perfect gradient. Boring? No. Reliable? Absolutely.",
      emoji: "📊",
    },
    "the-refactorer": {
      title: "The Refactorer",
      description:
        "You don't just write code — you rewrite it. Better. Cleaner. Your PRs are full of 'refactored X' and 'simplified Y'. The codebase thanks you.",
      emoji: "🔧",
    },
    "the-shipmaster": {
      title: "The Shipmaster",
      description:
        "Your PRs get merged. Fast. High acceptance rate, low drama. You write code that reviewers approve on first read. Ship it.",
      emoji: "🚀",
    },
  },

  // ===== Error Messages =====
  errors: {
    rateLimit: (minutes: number) =>
      `Slow down, speed demon. GitHub rate limit hit. Try again in ${minutes} minute${minutes > 1 ? "s" : ""}.`,
    noData:
      "Looks like you're just getting started. Not much to wrap yet — but the potential is there.",
    authFailed:
      "GitHub login didn't work. Try again? It's not you, it's probably us.",
    networkError:
      "Connection hiccup. Check your internet and try again.",
    generic:
      "Something went wrong. Not your fault. Hit retry.",
  },

  // ===== UI Labels =====
  ui: {
    generateButton: "Generate My Wrapped",
    downloadPng: "Download PNG",
    copyLink: "Copy Link",
    linkCopied: "Copied!",
    shareTitle: "Share your wrapped",
    shareDescription: "Show the world what you built this year.",
    yearSelector: "Select year",
    loginButton: "Connect GitHub",
    logoutButton: "Sign out",
    loadingStats: "Crunching your GitHub data...",
    loadingStatsSub: "This takes a few seconds. We're reading a lot of commits.",
    slideCounter: (current: number, total: number) =>
      `${current} / ${total}`,
    poweredBy: "Powered by the GitHub API and questionable life choices.",
  },
} as const;

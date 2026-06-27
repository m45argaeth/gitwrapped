"use client";

import { motion } from "framer-motion";
import { COPY } from "@/lib/copy";
import type { WrappedStats } from "@/types";

export default function LongestStreakSlide({ stats }: { stats: WrappedStats }) {
  const copy = COPY.slides.longestStreak;
  const days = stats.longestStreak;

  return (
    <div className="flex flex-col items-center gap-6">
      <span className="text-xs font-mono uppercase tracking-widest text-accent-red">
        {copy.label}
      </span>

      {/* Fire emoji + number */}
      <motion.div
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
        className="flex flex-col items-center gap-2"
      >
        <span className="text-6xl">🔥</span>
        <span className="text-7xl sm:text-8xl md:text-9xl font-bold text-gradient leading-none">
          {days}
        </span>
        <span className="text-lg text-text-secondary font-medium">
          days straight
        </span>
      </motion.div>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="text-xl sm:text-2xl text-text-primary font-medium"
      >
        {copy.headline(days)}
      </motion.p>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="text-sm text-text-secondary max-w-md"
      >
        {copy.subtext(days)}
      </motion.p>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="text-xs text-text-muted"
      >
        {copy.funFact(days)}
      </motion.p>
    </div>
  );
}

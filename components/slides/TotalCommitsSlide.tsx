"use client";

import { motion } from "framer-motion";
import { COPY } from "@/lib/copy";
import type { WrappedStats } from "@/types";

export default function TotalCommitsSlide({ stats }: { stats: WrappedStats }) {
  const copy = COPY.slides.totalCommits;

  return (
    <div className="flex flex-col items-center gap-6">
      <span className="text-xs font-mono uppercase tracking-widest text-accent-purple">
        {copy.label}
      </span>

      {/* Big number */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-7xl sm:text-8xl md:text-9xl font-bold text-gradient leading-none"
      >
        {stats.totalCommits.toLocaleString()}
      </motion.div>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="text-xl sm:text-2xl text-text-primary font-medium"
      >
        {copy.headline(stats.totalCommits)}
      </motion.p>

      {/* Percentile badge */}
      {stats.commitPercentile > 50 && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.3 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-purple/15 border border-accent-purple/30"
        >
          <span className="text-sm font-medium text-accent-purple">
            Top {stats.commitPercentile}%
          </span>
        </motion.div>
      )}

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="text-sm text-text-secondary max-w-md"
      >
        {copy.funFact(stats.totalCommits)}
      </motion.p>
    </div>
  );
}

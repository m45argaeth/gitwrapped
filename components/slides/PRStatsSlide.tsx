"use client";

import { motion } from "framer-motion";
import { COPY } from "@/lib/copy";
import type { WrappedStats } from "@/types";

export default function PRStatsSlide({ stats }: { stats: WrappedStats }) {
  const copy = COPY.slides.prStats;
  const { totalPRs, mergedPRs, acceptanceRate } = stats.prStats;

  return (
    <div className="flex flex-col items-center gap-6">
      <span className="text-xs font-mono uppercase tracking-widest text-accent-purple">
        {copy.label}
      </span>

      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-3xl sm:text-4xl font-bold text-text-primary text-center"
      >
        {copy.headline(totalPRs, mergedPRs)}
      </motion.h2>

      {/* PR Ratio Visualization */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        <div className="flex h-4 rounded-full overflow-hidden bg-bg-elevated border border-border-default">
          <div
            className="bg-accent-green transition-all"
            style={{ width: `${acceptanceRate}%` }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-xs text-accent-green font-mono">
            {mergedPRs} merged
          </span>
          <span className="text-xs text-text-muted font-mono">
            {totalPRs - mergedPRs} other
          </span>
        </div>
      </motion.div>

      {/* Acceptance Rate */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="flex flex-col items-center gap-1"
      >
        <span className="text-5xl sm:text-6xl font-bold text-gradient">
          {acceptanceRate}%
        </span>
        <span className="text-sm text-text-secondary">acceptance rate</span>
      </motion.div>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="text-sm text-text-secondary max-w-md"
      >
        {copy.subtext(acceptanceRate)}
      </motion.p>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="text-xs text-text-muted"
      >
        {copy.funFact(acceptanceRate)}
      </motion.p>
    </div>
  );
}

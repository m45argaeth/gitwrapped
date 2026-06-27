"use client";

import { motion } from "framer-motion";
import { COPY } from "@/lib/copy";
import type { WrappedStats } from "@/types";

export default function TopRepoSlide({ stats }: { stats: WrappedStats }) {
  const copy = COPY.slides.topRepo;
  const { topRepo } = stats;

  if (!topRepo || !topRepo.name) {
    return (
      <div className="flex flex-col items-center gap-6">
        <span className="text-xs font-mono uppercase tracking-widest text-accent-purple">
          {copy.label}
        </span>
        <p className="text-text-secondary">No repo data available</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <span className="text-xs font-mono uppercase tracking-widest text-accent-purple">
        {copy.label}
      </span>

      {/* Repo Card */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-sm p-6 rounded-xl bg-bg-card border border-border-default"
      >
        <div className="flex items-start gap-4">
          {/* Repo icon */}
          <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-accent-purple/10 border border-accent-purple/20 flex items-center justify-center">
            <svg className="w-6 h-6 text-accent-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
            </svg>
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-lg font-mono font-medium text-text-primary truncate">
              {topRepo.owner}/{topRepo.name}
            </p>
            <p className="text-sm text-text-secondary mt-1">
              {topRepo.commits} commits this year
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="flex flex-col items-center gap-1"
      >
        <span className="text-5xl sm:text-6xl font-bold text-gradient">
          {topRepo.commits}
        </span>
        <span className="text-sm text-text-secondary">commits to {topRepo.name}</span>
      </motion.div>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="text-sm text-text-secondary max-w-md"
      >
        {copy.subtext(topRepo.name, topRepo.commits)}
      </motion.p>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="text-xs text-text-muted"
      >
        {copy.funFact(topRepo.commits)}
      </motion.p>
    </div>
  );
}

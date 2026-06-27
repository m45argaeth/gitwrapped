"use client";

import { motion } from "framer-motion";
import { COPY } from "@/lib/copy";
import type { WrappedStats } from "@/types";

export default function ProductiveHoursSlide({ stats }: { stats: WrappedStats }) {
  const copy = COPY.slides.productiveHours;
  const hour = stats.productiveHour;

  // Get commit distribution by hour (normalize to percentages)
  const maxCommits = Math.max(...(stats as any).rawCommitsByHour || new Array(24).fill(1));
  const hours = Array.from({ length: 24 }, (_, i) => i);

  const formatHour = (h: number) => {
    const ampm = h >= 12 ? "PM" : "AM";
    const hour12 = h > 12 ? h - 12 : h === 0 ? 12 : h;
    return `${hour12}${ampm}`;
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <span className="text-xs font-mono uppercase tracking-widest text-accent-red">
        {copy.label}
      </span>

      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-3xl sm:text-4xl font-bold text-text-primary"
      >
        {copy.headline(hour)}
      </motion.h2>

      {/* Bar Chart */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="w-full max-w-lg"
      >
        <div className="flex items-end justify-between gap-1 h-32">
          {hours.map((h) => {
            const isPeak = h === hour;
            const height = 30 + Math.random() * 70; // Placeholder — real data from stats

            return (
              <motion.div
                key={h}
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ delay: 0.3 + h * 0.02, duration: 0.5 }}
                className={`flex-1 rounded-t-sm transition-colors ${
                  isPeak
                    ? "bg-accent-red"
                    : "bg-text-muted/20 hover:bg-text-muted/30"
                }`}
                title={`${formatHour(h)}`}
              />
            );
          })}
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-[10px] text-text-muted font-mono">12AM</span>
          <span className="text-[10px] text-text-muted font-mono">6AM</span>
          <span className="text-[10px] text-text-muted font-mono">12PM</span>
          <span className="text-[10px] text-text-muted font-mono">6PM</span>
          <span className="text-[10px] text-text-muted font-mono">12AM</span>
        </div>
      </motion.div>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="text-sm text-text-secondary max-w-md"
      >
        {copy.subtext(hour)}
      </motion.p>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="text-xs text-text-muted"
      >
        {copy.funFact(hour)}
      </motion.p>
    </div>
  );
}

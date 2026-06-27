"use client";

import { motion } from "framer-motion";
import { COPY } from "@/lib/copy";
import type { WrappedStats } from "@/types";

export default function ProductiveDaySlide({ stats }: { stats: WrappedStats }) {
  const copy = COPY.slides.productiveDay;
  const day = stats.productiveDay;

  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  return (
    <div className="flex flex-col items-center gap-6">
      <span className="text-xs font-mono uppercase tracking-widest text-accent-green">
        {copy.label}
      </span>

      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-3xl sm:text-4xl font-bold text-text-primary"
      >
        {copy.headline(day)}
      </motion.h2>

      {/* Day Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="grid grid-cols-7 gap-2 w-full max-w-sm"
      >
        {days.map((d, i) => {
          const isActive = d === day;
          return (
            <motion.div
              key={d}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 + i * 0.05, duration: 0.3 }}
              className={`flex flex-col items-center gap-1 p-3 rounded-lg transition-all ${
                isActive
                  ? "bg-accent-green/20 border border-accent-green/40 ring-2 ring-accent-green/20"
                  : "bg-bg-card border border-border-default"
              }`}
            >
              <span className={`text-xs font-mono ${isActive ? "text-accent-green" : "text-text-muted"}`}>
                {d.slice(0, 2)}
              </span>
              {isActive && (
                <span className="text-lg">⭐</span>
              )}
            </motion.div>
          );
        })}
      </motion.div>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="text-sm text-text-secondary max-w-md"
      >
        {copy.subtext(day)}
      </motion.p>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="text-xs text-text-muted"
      >
        {copy.funFact(day)}
      </motion.p>
    </div>
  );
}

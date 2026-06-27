"use client";

import { motion } from "framer-motion";
import { COPY } from "@/lib/copy";
import type { WrappedStats } from "@/types";

export default function TopLanguagesSlide({ stats }: { stats: WrappedStats }) {
  const copy = COPY.slides.topLanguages;
  const languages = stats.topLanguages.slice(0, 5);
  const topLang = languages[0]?.name || "Code";
  const secondLang = languages[1]?.name || "more code";

  // Simple donut chart using SVG
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  let accumulatedOffset = 0;

  return (
    <div className="flex flex-col items-center gap-6">
      <span className="text-xs font-mono uppercase tracking-widest text-accent-cyan">
        {copy.label}
      </span>

      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-3xl sm:text-4xl font-bold text-text-primary"
      >
        {copy.headline}
      </motion.h2>

      {/* Donut Chart */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="relative w-48 h-48"
      >
        <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
          {languages.map((lang, i) => {
            const segmentLength = (lang.percentage / 100) * circumference;
            const offset = accumulatedOffset;
            accumulatedOffset += segmentLength;

            return (
              <motion.circle
                key={lang.name}
                cx="100"
                cy="100"
                r={radius}
                fill="none"
                stroke={lang.color}
                strokeWidth="24"
                strokeDasharray={`${segmentLength} ${circumference - segmentLength}`}
                strokeDashoffset={-offset}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold text-text-primary">{topLang}</span>
        </div>
      </motion.div>

      {/* Legend */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="flex flex-wrap justify-center gap-3"
      >
        {languages.map((lang) => (
          <div key={lang.name} className="flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: lang.color }}
            />
            <span className="text-xs text-text-secondary font-mono">
              {lang.name} {lang.percentage}%
            </span>
          </div>
        ))}
      </motion.div>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="text-sm text-text-secondary max-w-md"
      >
        {copy.funFact(topLang, secondLang)}
      </motion.p>
    </div>
  );
}

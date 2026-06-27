"use client";

import { motion } from "framer-motion";
import { COPY } from "@/lib/copy";
import type { WrappedStats } from "@/types";

export default function CodePersonalitySlide({ stats }: { stats: WrappedStats }) {
  const { persona } = stats;
  const copy = COPY.slides.codePersonality;

  return (
    <div className="flex flex-col items-center gap-6">
      <span className="text-xs font-mono uppercase tracking-widest text-accent-cyan">
        {copy.label}
      </span>

      {/* Persona Card */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0, rotateY: -10 }}
        animate={{ scale: 1, opacity: 1, rotateY: 0 }}
        transition={{ duration: 0.6, type: "spring" }}
        className="relative w-full max-w-sm p-8 rounded-2xl bg-bg-card border border-border-default overflow-hidden"
      >
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/5 to-accent-purple/5" />

        <div className="relative flex flex-col items-center gap-4">
          {/* Emoji */}
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, duration: 0.4, type: "spring", bounce: 0.5 }}
            className="text-6xl"
          >
            {persona.emoji}
          </motion.span>

          {/* Title */}
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-2xl sm:text-3xl font-bold text-gradient"
          >
            {persona.title}
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-sm text-text-secondary leading-relaxed text-center"
          >
            {persona.description}
          </motion.p>
        </div>
      </motion.div>

      <motion.h3
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="text-lg text-text-primary font-medium"
      >
        {copy.headline(persona.title)}
      </motion.h3>
    </div>
  );
}

"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { COPY } from "@/lib/copy";
import { SLIDE_CONFIGS } from "@/types";
import type { WrappedStats, SlideType } from "@/types";
import TotalCommitsSlide from "@/components/slides/TotalCommitsSlide";
import TopLanguagesSlide from "@/components/slides/TopLanguagesSlide";
import ProductiveHoursSlide from "@/components/slides/ProductiveHoursSlide";
import ProductiveDaySlide from "@/components/slides/ProductiveDaySlide";
import LongestStreakSlide from "@/components/slides/LongestStreakSlide";
import PRStatsSlide from "@/components/slides/PRStatsSlide";
import CodePersonalitySlide from "@/components/slides/CodePersonalitySlide";
import TopRepoSlide from "@/components/slides/TopRepoSlide";

interface SlideContainerProps {
  stats: WrappedStats;
}

const slideComponents: Record<SlideType, React.ComponentType<{ stats: WrappedStats }>> = {
  "total-commits": TotalCommitsSlide,
  "top-languages": TopLanguagesSlide,
  "productive-hours": ProductiveHoursSlide,
  "productive-day": ProductiveDaySlide,
  "longest-streak": LongestStreakSlide,
  "pr-stats": PRStatsSlide,
  "code-personality": CodePersonalitySlide,
  "top-repo": TopRepoSlide,
};

export default function SlideContainer({ stats }: SlideContainerProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const totalSlides = SLIDE_CONFIGS.length;

  const goToSlide = useCallback((index: number) => {
    if (index >= 0 && index < totalSlides) {
      setCurrentSlide(index);
    }
  }, [totalSlides]);

  const nextSlide = useCallback(() => {
    goToSlide(currentSlide + 1);
  }, [currentSlide, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(currentSlide - 1);
  }, [currentSlide, goToSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        nextSlide();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        prevSlide();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Touch/swipe support
  useEffect(() => {
    let touchStartX = 0;
    let touchStartY = 0;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;
      const diffX = touchStartX - touchEndX;
      const diffY = touchStartY - touchEndY;

      // Only trigger if horizontal swipe is dominant
      if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
        if (diffX > 0) nextSlide();
        else prevSlide();
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("touchstart", handleTouchStart);
      container.addEventListener("touchend", handleTouchEnd);
    }

    return () => {
      if (container) {
        container.removeEventListener("touchstart", handleTouchStart);
        container.removeEventListener("touchend", handleTouchEnd);
      }
    };
  }, [nextSlide, prevSlide]);

  const config = SLIDE_CONFIGS[currentSlide];
  const SlideComponent = slideComponents[config.type];

  return (
    <div ref={containerRef} className="relative">
      {/* Slide */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="min-h-[calc(100dvh-8rem)] flex items-center justify-center px-4"
          style={{
            background: `radial-gradient(ellipse at center, ${config.gradientFrom}08 0%, transparent 70%)`,
          }}
        >
          <div className="max-w-2xl w-full mx-auto text-center">
            <SlideComponent stats={stats} />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Dots */}
      <div className="fixed bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-2 z-40">
        {SLIDE_CONFIGS.map((_, i) => (
          <button
            key={i}
            onClick={() => goToSlide(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === currentSlide
                ? "w-6 bg-accent-purple"
                : "bg-text-muted/30 hover:bg-text-muted/50"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Arrow Navigation */}
      <div className="fixed bottom-20 left-0 right-0 flex justify-between px-4 z-30 pointer-events-none">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="pointer-events-auto p-2 rounded-full bg-bg-elevated/50 border border-border-default text-text-secondary hover:text-text-primary disabled:opacity-20 disabled:cursor-not-allowed transition-all"
          aria-label="Previous slide"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          disabled={currentSlide === totalSlides - 1}
          className="pointer-events-auto p-2 rounded-full bg-bg-elevated/50 border border-border-default text-text-secondary hover:text-text-primary disabled:opacity-20 disabled:cursor-not-allowed transition-all"
          aria-label="Next slide"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Slide Counter */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 text-xs text-text-muted font-mono z-40">
        {COPY.ui.slideCounter(currentSlide + 1, totalSlides)}
      </div>
    </div>
  );
}

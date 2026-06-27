"use client";

import { useState, useRef, useCallback } from "react";
import { toPng } from "html-to-image";
import { COPY } from "@/lib/copy";
import type { WrappedStats } from "@/types";

interface SharePanelProps {
  stats: WrappedStats;
  year: number;
}

export default function SharePanel({ stats, year }: SharePanelProps) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [shareUrl, setShareUrl] = useState<string | null>(null);

  const handleCopyLink = useCallback(async () => {
    try {
      // Create share link
      const res = await fetch("/api/share", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stats, year }),
      });

      if (res.ok) {
        const data = await res.json();
        setShareUrl(data.shareUrl);
        await navigator.clipboard.writeText(data.shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // Fallback: copy current URL
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [stats, year]);

  const handleDownload = useCallback(async () => {
    setDownloading(true);
    try {
      // Find the current slide element
      const slideElement = document.querySelector('[data-slide="true"]') ||
        document.querySelector('.min-h-\\[calc\\(100dvh-8rem\\)\\]');

      if (!slideElement) {
        // Fallback: generate a simple card
        const card = document.createElement("div");
        card.style.cssText = `
          width: 600px; padding: 40px; background: #0a0a0a;
          color: #f7f8f8; font-family: Inter, system-ui, sans-serif;
          text-align: center; border-radius: 16px;
        `;
        card.innerHTML = `
          <h1 style="font-size: 48px; font-weight: 700; background: linear-gradient(135deg, #635bff, #00d4ff); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
            GitWrapped ${year}
          </h1>
          <p style="font-size: 18px; color: #a0a0a0; margin-top: 16px;">
            ${stats.totalCommits} commits · ${stats.topLanguages[0]?.name || "Code"} · ${stats.persona.title}
          </p>
        `;
        document.body.appendChild(card);
        const dataUrl = await toPng(card, { backgroundColor: "#0a0a0a" });
        document.body.removeChild(card);

        const link = document.createElement("a");
        link.download = `gitwrapped-${year}.png`;
        link.href = dataUrl;
        link.click();
      } else {
        const dataUrl = await toPng(slideElement as HTMLElement, {
          backgroundColor: "#0a0a0a",
          quality: 0.95,
        });
        const link = document.createElement("a");
        link.download = `gitwrapped-${year}-slide.png`;
        link.href = dataUrl;
        link.click();
      }
    } catch (err) {
      console.error("Download failed:", err);
    } finally {
      setDownloading(false);
    }
  }, [stats, year]);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-bg-deep/80 glass border-t border-border-subtle">
      <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-center gap-4">
        {/* Download PNG */}
        <button
          onClick={handleDownload}
          disabled={downloading}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-bg-elevated border border-border-default text-sm text-text-secondary hover:text-text-primary hover:border-border-accent transition-all disabled:opacity-50"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          {downloading ? "Saving..." : COPY.ui.downloadPng}
        </button>

        {/* Copy Link */}
        <button
          onClick={handleCopyLink}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent-purple/10 border border-accent-purple/30 text-sm text-accent-purple hover:bg-accent-purple/20 transition-all"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
          {copied ? COPY.ui.linkCopied : COPY.ui.copyLink}
        </button>

        {/* Back to Dashboard */}
        <a
          href="/dashboard"
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-text-muted hover:text-text-secondary transition-colors"
        >
          ← New wrapped
        </a>
      </div>
    </div>
  );
}

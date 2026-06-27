"use client";

import { useState, useEffect, useCallback } from "react";
import { useSession } from "next-auth/react";
import { useParams, useSearchParams } from "next/navigation";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import SlideContainer from "@/components/SlideContainer";
import SharePanel from "@/components/SharePanel";
import { COPY } from "@/lib/copy";
import type { WrappedStats } from "@/types";

function WrappedContent() {
  const { data: session, status } = useSession();
  const params = useParams();
  const searchParams = useSearchParams();
  const year = Number(params.year);
  const shareId = searchParams.get("share");

  const [stats, setStats] = useState<WrappedStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchStats() {
      // If there's a share ID, fetch shared data
      if (shareId) {
        try {
          const res = await fetch(`/api/share?id=${shareId}`);
          if (res.ok) {
            const data = await res.json();
            setStats(data.stats);
            setLoading(false);
            return;
          }
        } catch {}
      }

      // Otherwise fetch fresh data
      if (!session) return;

      try {
        setLoading(true);
        const res = await fetch(`/api/github-stats?year=${year}`);
        const data = await res.json();

        if (!res.ok) {
          if (data.error === "rate_limit") {
            setError(data.message);
          } else {
            setError(data.message || COPY.errors.generic);
          }
          return;
        }

        setStats(data);
      } catch (err) {
        setError(COPY.errors.networkError);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, [session, year, shareId]);

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <svg className="animate-spin h-6 w-6 text-accent-purple" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <span className="text-lg font-medium text-text-primary">
              {COPY.ui.loadingStats}
            </span>
          </div>
          <p className="text-sm text-text-muted">{COPY.ui.loadingStatsSub}</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="text-4xl mb-4">😬</div>
          <p className="text-lg text-text-primary mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-accent-purple hover:brightness-110 text-white font-medium px-6 py-2.5 rounded-lg transition-all"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="text-center">
          <div className="text-4xl mb-4">📭</div>
          <p className="text-lg text-text-primary mb-2">{COPY.errors.noData}</p>
          <a
            href="/dashboard"
            className="text-accent-purple hover:underline text-sm"
          >
            ← Back to dashboard
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-16">
        <SlideContainer stats={stats} />
        <SharePanel stats={stats} year={year} />
      </div>
    </div>
  );
}

export default function WrappedPage() {
  return (
    <Providers>
      <WrappedContent />
    </Providers>
  );
}

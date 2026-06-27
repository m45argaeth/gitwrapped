"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import { COPY } from "@/lib/copy";

function DashboardContent() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [year, setYear] = useState(new Date().getFullYear());
  const [loading, setLoading] = useState(false);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-text-secondary">Loading...</div>
      </div>
    );
  }

  if (!session) {
    return null; // Middleware handles redirect
  }

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 2007 }, (_, i) => currentYear - i);

  const handleGenerate = async () => {
    setLoading(true);
    router.push(`/wrapped/${year}`);
  };

  return (
    <div className="min-h-screen pt-24 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4">
            Hey, {session.user?.name?.split(" ")[0] || "there"} 👋
          </h1>
          <p className="text-text-secondary">
            Pick a year and let&apos;s see what you built.
          </p>
        </div>

        {/* Year Selector */}
        <div className="bg-bg-card border border-border-default rounded-xl p-8 mb-8">
          <label className="block text-sm font-medium text-text-secondary mb-4 uppercase tracking-wider">
            {COPY.ui.yearSelector}
          </label>
          <select
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="w-full bg-bg-elevated border border-border-default rounded-lg px-4 py-3 text-text-primary text-lg font-mono appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent-purple/50"
          >
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full bg-accent-purple hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium px-8 py-4 rounded-xl transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] text-lg"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              {COPY.ui.loadingStats}
            </span>
          ) : (
            COPY.ui.generateButton
          )}
        </button>

        {/* Info */}
        {loading && (
          <p className="text-center text-sm text-text-muted mt-4">
            {COPY.ui.loadingStatsSub}
          </p>
        )}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Providers>
      <Navbar />
      <DashboardContent />
    </Providers>
  );
}

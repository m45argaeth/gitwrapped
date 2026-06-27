"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import Image from "next/image";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border-subtle">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold text-gradient">GitWrapped</span>
        </a>

        {/* Auth */}
        <div className="flex items-center gap-4">
          {session?.user ? (
            <div className="flex items-center gap-3">
              <a
                href="/dashboard"
                className="text-sm text-text-secondary hover:text-text-primary transition-colors"
              >
                Dashboard
              </a>
              <div className="flex items-center gap-2">
                <Image
                  src={session.user.image || ""}
                  alt={session.user.name || "User"}
                  width={32}
                  height={32}
                  className="rounded-full border border-border-default"
                />
                <button
                  onClick={() => signOut()}
                  className="text-sm text-text-muted hover:text-text-primary transition-colors"
                >
                  Sign out
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => signIn("github")}
              className="bg-accent-purple hover:brightness-110 text-white text-sm font-medium px-4 py-2 rounded-lg transition-all"
            >
              Connect GitHub
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

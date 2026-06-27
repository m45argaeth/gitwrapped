import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import ConsoleEasterEgg from "@/components/ConsoleEasterEgg";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GitWrapped — Your Year in Code",
  description:
    "See your GitHub year in review. Commits, languages, streaks, and your developer personality — wrapped.",
  openGraph: {
    title: "GitWrapped — Your Year in Code",
    description: "Your GitHub stats, wrapped.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-bg-deep text-text-primary font-sans antialiased safe-top safe-bottom">
        <ConsoleEasterEgg />
        {children}
      </body>
    </html>
  );
}

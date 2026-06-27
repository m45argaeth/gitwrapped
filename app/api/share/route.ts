// /api/share — saves a wrapped snapshot for sharing
import { NextRequest, NextResponse } from "next/server";
import { generateShareId } from "@/lib/stats";

// In-memory store for MVP (replace with Vercel KV for production)
const shareStore = new Map<string, any>();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { stats, year } = body;

    if (!stats || !year) {
      return NextResponse.json(
        { error: "Missing stats or year" },
        { status: 400 }
      );
    }

    const shareId = generateShareId();
    shareStore.set(shareId, {
      stats,
      year,
      createdAt: Date.now(),
    });

    const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
    const shareUrl = `${baseUrl}/wrapped/${year}?share=${shareId}`;

    return NextResponse.json({ shareId, shareUrl });
  } catch (error) {
    console.error("Share error:", error);
    return NextResponse.json(
      { error: "Failed to create share link" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const shareId = request.nextUrl.searchParams.get("id");

  if (!shareId) {
    return NextResponse.json(
      { error: "Missing share ID" },
      { status: 400 }
    );
  }

  const data = shareStore.get(shareId);
  if (!data) {
    return NextResponse.json(
      { error: "Share link not found or expired" },
      { status: 404 }
    );
  }

  return NextResponse.json(data);
}

import { NextResponse } from "next/server";

import { routeEmbeddings } from "@/lib/ai/providers";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const query = typeof body?.query === "string" ? body.query.trim() : "";
    if (!query) return NextResponse.json({ error: "Missing query" }, { status: 400 });

    const vector = await routeEmbeddings({ role: "embeddings", inputs: query });

    return NextResponse.json({
      query,
      vector,
      results: [],
      note:
        "Wire this route to your Supabase pgvector table and RPC function for similarity search.",
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}


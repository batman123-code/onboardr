import { NextResponse } from "next/server";

import { routeEmbeddings } from "@/lib/ai/providers";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const text = typeof body?.text === "string" ? body.text.trim() : "";

    if (!text) {
      return NextResponse.json({ error: "Missing text" }, { status: 400 });
    }

    const embedding = await routeEmbeddings({ role: "embeddings", inputs: text });

    return NextResponse.json({
      model: "auto",
      embedding: Array.isArray(embedding[0]) ? embedding[0] : embedding,
      provider: process.env.AI_PROVIDER ?? "gemini",
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}


import { NextResponse } from "next/server";

import { routeChat } from "@/lib/ai/providers";
import type { ChatMessage } from "@/lib/ai/types";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const file = typeof body?.file === "string" ? body.file.trim() : "";
    const context = typeof body?.context === "string" ? body.context.trim() : "";

    const analysis = await routeChat("reasoning", [
      {
        role: "system",
        content:
          "Explain repository structure, blast radius, risks, and architectural intent with grounded engineering language.",
      } satisfies ChatMessage,
      {
        role: "user",
        content: `Analyze this repository target.\nFile or module: ${file || "unknown"}\nContext: ${context || "none"}\nExplain what it does, what depends on it, what breaks if it changes, and what files matter most.`,
      },
    ]);

    return NextResponse.json({ file, context, analysis });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}


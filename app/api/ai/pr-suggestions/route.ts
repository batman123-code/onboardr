import { NextResponse } from "next/server";

import { routeChat } from "@/lib/ai/providers";
import type { ChatMessage } from "@/lib/ai/types";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const repo = typeof body?.repo === "string" ? body.repo.trim() : "";
    const summary = typeof body?.summary === "string" ? body.summary.trim() : "";

    const suggestions = await routeChat("reasoning", [
      {
        role: "system",
        content:
          "Return concise JSON-ish bullets for beginner-friendly PR suggestions: easy bugs, tests, docs, comments, and low-risk fixes.",
      } satisfies ChatMessage,
      {
        role: "user",
        content: `Repo: ${repo || "unknown"}\nSummary: ${summary || "none"}\nReturn 5 suggested first PRs with title, why it is easy, and expected effort.`,
      },
    ]);

    return NextResponse.json({ repo, summary, suggestions });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}


import { NextResponse } from "next/server";

import { routeChat } from "@/lib/ai/providers";
import type { ChatMessage } from "@/lib/ai/types";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const repo = typeof body?.repo === "string" ? body.repo.trim() : "";
    const role = typeof body?.role === "string" ? body.role.trim() : "engineer";
    const focus = typeof body?.focus === "string" ? body.focus.trim() : "general onboarding";

    const answer = await routeChat("reasoning", [
      {
        role: "system",
        content:
          "Generate a practical onboarding plan with milestones, learning sequence, dependencies, and first tasks.",
      } satisfies ChatMessage,
      {
        role: "user",
        content: `Repo: ${repo || "unknown"}\nRole: ${role}\nFocus: ${focus}\nCreate a 2-week onboarding plan, architecture explanation, dependency flow summary, and learning sequence.`,
      },
    ]);

    return NextResponse.json({
      repo,
      role,
      focus,
      plan: answer,
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}


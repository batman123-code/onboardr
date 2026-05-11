import { NextResponse } from "next/server";

import { routeChat } from "@/lib/ai/providers";
import type { ChatMessage } from "@/lib/ai/types";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const prompt = typeof body?.prompt === "string" ? body.prompt.trim() : "";
    const messages = Array.isArray(body?.messages) ? (body.messages as ChatMessage[]) : [];
    const stream = body?.stream === true;

    const finalMessages: ChatMessage[] =
      messages.length > 0
        ? messages
        : prompt
          ? [
              {
                role: "system",
                content:
                  "You are Onboardr, a repo-aware assistant that answers with concise, cited engineering guidance.",
              },
              { role: "user", content: prompt },
            ]
          : [];

    if (finalMessages.length === 0) {
      return NextResponse.json({ error: "Missing prompt or messages" }, { status: 400 });
    }

    const answer = await routeChat("chat", finalMessages, {
      temperature: typeof body?.temperature === "number" ? body.temperature : 0.2,
      maxOutputTokens: typeof body?.maxOutputTokens === "number" ? body.maxOutputTokens : 1024,
    });

    if (!stream) {
      return NextResponse.json({
        model: "auto",
        answer,
        provider: process.env.AI_PROVIDER ?? "gemini",
      });
    }

    const encoder = new TextEncoder();
    const chunks = answer.match(/.{1,48}/gs) ?? [answer];
    const streamBody = new ReadableStream({
      async start(controller) {
        for (const chunk of chunks) {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ chunk })}\n\n`));
          await new Promise((resolve) => setTimeout(resolve, 12));
        }
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ done: true })}\n\n`));
        controller.close();
      },
    });

    return new Response(streamBody, {
      headers: {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}


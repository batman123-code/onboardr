"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, FileCode2, Sparkles, Cpu } from "lucide-react";

import { cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations?: { file: string; lines: string }[];
  thinking?: boolean;
}

const SUGGESTIONS = [
  "What does the repo chat system do?",
  "Explain the architecture of this app.",
  "What are the first PR opportunities?",
  "How does semantic search work?",
];

export function RepoChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "seed-1",
      role: "assistant",
      content:
        "Ask me anything about the codebase. I can explain architecture, propose onboarding plans, identify PR ideas, and answer repo questions.",
    },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    node.scrollTop = node.scrollHeight;
  }, [messages]);

  const transcript = useMemo(
    () =>
      messages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
    [messages]
  );

  async function send(prompt: string) {
    if (!prompt.trim() || busy) return;
    setBusy(true);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: prompt.trim(),
    };
    const assistantId = `a-${Date.now()}`;
    setMessages((m) => [
      ...m,
      userMsg,
      { id: assistantId, role: "assistant", content: "", thinking: true },
    ]);
    setInput("");

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content:
                "You are Onboardr, a repo-aware assistant that answers with concise, grounded engineering guidance. Mention uncertainty instead of inventing facts. Keep answers actionable.",
            },
            ...transcript,
            { role: "user", content: prompt.trim() },
          ],
          stream: true,
        }),
      });

      if (!response.body) throw new Error("Missing response stream");
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const parts = buffer.split("\n\n");
        buffer = parts.pop() ?? "";

        for (const part of parts) {
          const line = part.trim();
          if (!line.startsWith("data: ")) continue;
          const payload = JSON.parse(line.slice(6)) as { chunk?: string; done?: boolean };
          if (payload.chunk) {
            setMessages((m) =>
              m.map((x) =>
                x.id === assistantId
                  ? { ...x, content: x.content + payload.chunk, thinking: false }
                  : x
              )
            );
          }
        }
      }
    } catch (error) {
      setMessages((m) =>
        m.map((x) =>
          x.id === assistantId
            ? {
                ...x,
                content:
                  error instanceof Error
                    ? `AI request failed: ${error.message}`
                    : "AI request failed.",
                thinking: false,
              }
            : x
        )
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/[0.06] bg-card/40 backdrop-blur-2xl">
      <div className="absolute inset-0 -z-10 bg-aurora opacity-50" />

      <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-foreground/85">
            onboardr · ai chat
          </span>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <Cpu className="h-3 w-3" />
          <span>streaming · grounded · provider routed</span>
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative flex h-[520px] flex-col gap-4 overflow-y-auto px-5 py-5"
      >
        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "flex w-full",
                m.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              {m.role === "assistant" && (
                <div className="mr-3 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-neural-500 via-plasma-500 to-cyan-glow shadow-glow">
                  <Sparkles className="h-3.5 w-3.5 text-white/95" />
                </div>
              )}
              <div
                className={cn(
                  "max-w-[80%] rounded-2xl px-4 py-3 text-sm",
                  m.role === "user"
                    ? "border border-primary/30 bg-primary/15 text-foreground"
                    : "border border-white/[0.06] bg-background/60 text-foreground/90"
                )}
              >
                {m.role === "assistant" && m.thinking && !m.content ? (
                  <ThinkingDots />
                ) : (
                  <>
                    <Markdownish text={m.content} />
                    {m.citations && m.citations.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {m.citations.map((c) => (
                          <span
                            key={c.file}
                            className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-foreground/85"
                          >
                            <FileCode2 className="h-3 w-3 text-primary" />
                            {c.file}
                            <span className="text-muted-foreground">{c.lines}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="border-t border-white/[0.06] p-4">
        <div className="mb-3 flex flex-wrap gap-1.5">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => setInput(s)}
              className="rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1 text-[11px] text-foreground/80 transition hover:bg-white/[0.06] hover:text-foreground"
            >
              {s}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void send(input);
          }}
          className="relative flex items-center gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask the codebase anything…"
            className="h-12 w-full rounded-2xl border border-white/[0.08] bg-background/60 px-4 pr-12 text-sm text-foreground placeholder:text-muted-foreground focus-ring"
            disabled={busy}
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            aria-label="Send"
            className="absolute right-2 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground transition hover:brightness-110 disabled:opacity-40"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

function ThinkingDots() {
  return (
    <div className="flex items-center gap-1.5 py-0.5">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary [animation-delay:120ms]" />
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary [animation-delay:240ms]" />
      <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
        reasoning...
      </span>
    </div>
  );
}

function Markdownish({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <span className="leading-relaxed">
      {parts.map((p, i) =>
        p.startsWith("`") && p.endsWith("`") ? (
          <code key={i} className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[12px] text-foreground">
            {p.slice(1, -1)}
          </code>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </span>
  );
}


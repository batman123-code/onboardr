import { getModel } from "./registry";
import type { ChatMessage, EmbeddingRequest } from "./types";

const OPENAI_BASE_URL = process.env.OPENAI_BASE_URL ?? "https://api.openai.com/v1";
const GEMINI_BASE_URL =
  process.env.GEMINI_BASE_URL ??
  "https://generativelanguage.googleapis.com/v1beta";

function requireKey(name: string, value?: string) {
  if (!value) throw new Error(`Missing ${name}`);
  return value;
}

export async function routeChat(role: "chat" | "reasoning" | "summarizer", messages: ChatMessage[], opts?: { temperature?: number; maxOutputTokens?: number }) {
  const model = getModel(role);
  if (model.provider === "gemini") return geminiChat(model.model, messages, opts);
  if (model.provider === "openai-compatible") return openaiChat(model.model, messages, opts);
  throw new Error(`Unsupported provider: ${model.provider}`);
}

export async function routeEmbeddings(req: EmbeddingRequest) {
  const model = getModel(req.role);
  if (model.provider === "gemini") return geminiEmbeddings(model.model, req.inputs);
  if (model.provider === "openai-compatible") return openaiEmbeddings(model.model, req.inputs);
  throw new Error(`Unsupported provider: ${model.provider}`);
}

export async function geminiChat(model: string, messages: ChatMessage[], opts?: { temperature?: number; maxOutputTokens?: number }) {
  const key = requireKey("GEMINI_API_KEY", process.env.GEMINI_API_KEY);
  const url = `${GEMINI_BASE_URL}/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
  const contents = messages
    .filter((m) => m.role !== "system")
    .map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));
  const system = messages.find((m) => m.role === "system")?.content;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: system ? { parts: [{ text: system }] } : undefined,
      contents,
      generationConfig: {
        temperature: opts?.temperature ?? 0.2,
        maxOutputTokens: opts?.maxOutputTokens ?? 1024,
      },
    }),
  });
  if (!res.ok) throw new Error(`Gemini chat failed: ${res.status} ${await res.text()}`);
  const json = await res.json();
  return json.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
}

export async function openaiChat(model: string, messages: ChatMessage[], opts?: { temperature?: number; maxOutputTokens?: number }) {
  const key = requireKey("OPENAI_API_KEY", process.env.OPENAI_API_KEY);
  const res = await fetch(`${OPENAI_BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: opts?.temperature ?? 0.2,
      max_tokens: opts?.maxOutputTokens ?? 1024,
    }),
  });
  if (!res.ok) throw new Error(`OpenAI-compatible chat failed: ${res.status} ${await res.text()}`);
  const json = await res.json();
  return json.choices?.[0]?.message?.content ?? "";
}

export async function geminiEmbeddings(model: string, inputs: string | string[]) {
  const key = requireKey("GEMINI_API_KEY", process.env.GEMINI_API_KEY);
  const values = Array.isArray(inputs) ? inputs : [inputs];
  const res = await fetch(
    `${GEMINI_BASE_URL}/models/${encodeURIComponent(model)}:batchEmbedContents?key=${encodeURIComponent(key)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        requests: values.map((text) => ({
          model: `models/${model}`,
          content: { parts: [{ text }] },
        })),
      }),
    }
  );
  if (!res.ok) throw new Error(`Gemini embeddings failed: ${res.status} ${await res.text()}`);
  const json = await res.json();
  return json.embeddings?.map((e: { values: number[] }) => e.values) ?? [];
}

export async function openaiEmbeddings(model: string, inputs: string | string[]) {
  const key = requireKey("OPENAI_API_KEY", process.env.OPENAI_API_KEY);
  const res = await fetch(`${OPENAI_BASE_URL}/embeddings`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ model, input: inputs }),
  });
  if (!res.ok) throw new Error(`OpenAI-compatible embeddings failed: ${res.status} ${await res.text()}`);
  const json = await res.json();
  return json.data?.map((d: { embedding: number[] }) => d.embedding) ?? [];
}

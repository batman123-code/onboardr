import type { AiModelRole, AiProvider } from "./types";

export interface ModelSpec {
  role: AiModelRole;
  provider: AiProvider;
  model: string;
  purpose: string;
  notes: string;
}

const DEFAULT_PROVIDER = (process.env.AI_PROVIDER as AiProvider | undefined) ?? "gemini";

export const MODEL_REGISTRY: Record<AiModelRole, ModelSpec> = {
  chat: {
    role: "chat",
    provider: DEFAULT_PROVIDER,
    model:
      process.env.AI_CHAT_MODEL ??
      "gemini-2.0-flash",
    purpose: "Repo-aware chat and code explanations",
    notes: "Default chat model can be swapped without frontend changes.",
  },
  reasoning: {
    role: "reasoning",
    provider: DEFAULT_PROVIDER,
    model:
      process.env.AI_REASONING_MODEL ??
      "gemini-2.5-pro",
    purpose: "Long-form planning and architecture reasoning",
    notes: "Used for onboarding plans and architecture explanation.",
  },
  embeddings: {
    role: "embeddings",
    provider: DEFAULT_PROVIDER,
    model:
      process.env.AI_EMBEDDINGS_MODEL ??
      "text-embedding-004",
    purpose: "Semantic search and vector indexing",
    notes: "Embedding model used for chunking and retrieval.",
  },
  reranker: {
    role: "reranker",
    provider: DEFAULT_PROVIDER,
    model:
      process.env.AI_RERANKER_MODEL ??
      "BAAI/bge-reranker-v2-m3",
    purpose: "Rank candidate files, symbols, and PR ideas",
    notes: "Used after vector search to improve grounding.",
  },
  summarizer: {
    role: "summarizer",
    provider: DEFAULT_PROVIDER,
    model:
      process.env.AI_SUMMARIZER_MODEL ??
      "gemini-2.0-flash",
    purpose: "Concise onboarding plans and change summaries",
    notes: "Used to produce compact walkthroughs and plans.",
  },
};

export function getModel(role: AiModelRole) {
  return MODEL_REGISTRY[role];
}


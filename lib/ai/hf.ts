export type AiModelRole = "chat" | "reasoning" | "embeddings" | "reranker" | "summarizer";

export interface AiModelSpec {
  role: AiModelRole;
  name: string;
  provider: "huggingface";
  model: string;
  purpose: string;
  notes: string;
  task: "chat" | "feature-extraction";
}

export const aiModels: AiModelSpec[] = [
  {
    role: "chat",
    name: "Qwen/Qwen2.5-Coder-32B-Instruct",
    provider: "huggingface",
    model: "Qwen/Qwen2.5-Coder-32B-Instruct",
    purpose: "Repo-aware chat and code explanations",
    notes: "Hosted open-source coding model for grounded engineering answers.",
    task: "chat",
  },
  {
    role: "reasoning",
    name: "Qwen/Qwen2.5-7B-Instruct-1M",
    provider: "huggingface",
    model: "Qwen/Qwen2.5-7B-Instruct-1M",
    purpose: "Long-form planning and onboarding orchestration",
    notes: "Long-context hosted model for planning and summarization.",
    task: "chat",
  },
  {
    role: "embeddings",
    name: "BAAI/bge-m3",
    provider: "huggingface",
    model: "BAAI/bge-m3",
    purpose: "Semantic search and repo indexing",
    notes: "Hosted multilingual embedding model suitable for retrieval.",
    task: "feature-extraction",
  },
  {
    role: "reranker",
    name: "BAAI/bge-reranker-v2-m3",
    provider: "huggingface",
    model: "BAAI/bge-reranker-v2-m3",
    purpose: "Rank candidate files, symbols, and PR ideas",
    notes: "Hosted reranker for ranking retrieval candidates and PR suggestions.",
    task: "feature-extraction",
  },
  {
    role: "summarizer",
    name: "Qwen/Qwen2.5-Coder-14B-Instruct",
    provider: "huggingface",
    model: "Qwen/Qwen2.5-Coder-14B-Instruct",
    purpose: "Concise onboarding plans and change summaries",
    notes: "Smaller hosted code model for summaries and explainers.",
    task: "chat",
  },
];

export function getAiModel(role: AiModelRole): AiModelSpec {
  const model = aiModels.find((m) => m.role === role);
  if (!model) throw new Error(`No AI model configured for role: ${role}`);
  return model;
}

export function getHfToken() {
  return process.env.HF_TOKEN ?? "";
}

export const HF_CHAT_URL = "https://router.huggingface.co/v1/chat/completions";
export const HF_FEATURE_URL_PREFIX = "https://router.huggingface.co/hf-inference/models";

export async function hfChat(model: string, messages: Array<{ role: "system" | "user" | "assistant"; content: string }>) {
  const token = getHfToken();
  if (!token) throw new Error("Missing HF_TOKEN");

  const response = await fetch(HF_CHAT_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ model, messages }),
  });

  if (!response.ok) {
    throw new Error(`Hugging Face chat failed: ${response.status} ${await response.text()}`);
  }

  return response.json() as Promise<{
    choices?: Array<{ message?: { content?: string } }>;
  }>;
}

export async function hfFeatureExtraction(model: string, inputs: string | string[]) {
  const token = getHfToken();
  if (!token) throw new Error("Missing HF_TOKEN");

  const response = await fetch(`${HF_FEATURE_URL_PREFIX}/${encodeURIComponent(model)}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ inputs, normalize: true, truncate: true }),
  });

  if (!response.ok) {
    throw new Error(`Hugging Face feature extraction failed: ${response.status} ${await response.text()}`);
  }

  return response.json() as Promise<number[] | number[][]>;
}


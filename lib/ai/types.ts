export type AiProvider = "gemini" | "openai-compatible";

export type AiModelRole =
  | "chat"
  | "reasoning"
  | "embeddings"
  | "reranker"
  | "summarizer";

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface ChatRequest {
  role: AiModelRole;
  messages: ChatMessage[];
  temperature?: number;
  maxOutputTokens?: number;
}

export interface EmbeddingRequest {
  role: AiModelRole;
  inputs: string | string[];
}

export interface SearchResult {
  id: string;
  content: string;
  source: string;
  score: number;
  metadata?: Record<string, unknown>;
}

# Onboardr

> Your codebase finally explains itself.

Onboardr is an AI-native onboarding platform for developers joining massive codebases.

## Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- shadcn/ui primitives
- Framer Motion
- Supabase for storage and vector search
- Hosted AI providers

## AI Architecture

```text
Frontend
  ↓
API Layer
  ↓
AI Router
  ↓
Model Providers
  ├── Gemini
  ├── OpenAI-compatible APIs
  └── Supabase RAG
```

The frontend never talks to providers directly. All secrets stay server-side.

## Environment

Create `.env.local` from `.env.example`:

```env
GEMINI_API_KEY=YOUR_GEMINI_KEY
OPENAI_API_KEY=YOUR_OPENAI_KEY
OPENAI_BASE_URL=https://api.openai.com/v1
AI_PROVIDER=gemini
AI_CHAT_MODEL=gemini-2.0-flash
AI_REASONING_MODEL=gemini-2.5-pro
AI_EMBEDDINGS_MODEL=text-embedding-004
AI_RERANKER_MODEL=BAAI/bge-reranker-v2-m3
AI_SUMMARIZER_MODEL=gemini-2.0-flash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

## AI Features

- Repository AI chat
- AI onboarding generation
- Repository analysis
- Semantic repository search
- Suggested first pull requests
- Architecture explanation
- Repo-aware AI chat

## Providers

- Gemini for default chat, planning, and summaries
- OpenAI-compatible APIs for portable hosted inference

You can switch models with environment variables:

- `AI_PROVIDER`
- `AI_CHAT_MODEL`
- `AI_REASONING_MODEL`
- `AI_EMBEDDINGS_MODEL`
- `AI_RERANKER_MODEL`
- `AI_SUMMARIZER_MODEL`

## API Routes

- `POST /api/ai/chat`
- `POST /api/ai/onboarding`
- `POST /api/ai/repository/analysis`
- `POST /api/ai/search`
- `POST /api/ai/pr-suggestions`
- `POST /api/ai/embeddings`

## Supabase Vector Search

Use Supabase pgvector for storing embeddings and similarity search.

Recommended tables:

- `repo_chunks`
- `repo_files`
- `repo_embeddings`
- `repo_knowledge`

Recommended server-side RPCs:

- `match_repo_chunks`
- `match_repo_files`
- `store_repo_embedding`

Keep the service role key server-side only.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Notes

- Keep all AI keys in server env vars only
- Do not expose service role keys to the client
- Prefer streaming responses for chat
- Cache embeddings and retrieval results where possible


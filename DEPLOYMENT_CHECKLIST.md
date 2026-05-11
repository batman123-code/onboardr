# Vercel Deployment Checklist

## 1. Environment Variables

Add these in Vercel under `Project Settings > Environment Variables`:

- `GEMINI_API_KEY`
- `OPENAI_API_KEY`
- `OPENAI_BASE_URL`
- `AI_PROVIDER`
- `AI_CHAT_MODEL`
- `AI_REASONING_MODEL`
- `AI_EMBEDDINGS_MODEL`
- `AI_RERANKER_MODEL`
- `AI_SUMMARIZER_MODEL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

## 2. Recommended Values

- `AI_PROVIDER=gemini`
- `OPENAI_BASE_URL=https://api.openai.com/v1`
- `AI_CHAT_MODEL=gemini-2.0-flash`
- `AI_REASONING_MODEL=gemini-2.5-pro`
- `AI_EMBEDDINGS_MODEL=text-embedding-004`
- `AI_RERANKER_MODEL=BAAI/bge-reranker-v2-m3`
- `AI_SUMMARIZER_MODEL=gemini-2.0-flash`

## 3. Supabase

- Make sure your Supabase project is active
- Confirm the service role key is correct
- Confirm your tables/RPCs exist for RAG and vector search

## 4. Build Settings

- Framework preset: Next.js
- Build command: `npm run build`
- Output: default Next.js output

## 5. Before Deploying

- Run `npm run build` locally
- Make sure no secrets are committed to the repo
- Confirm the app works without local Ollama

## 6. After Deploying

- Open the deployed homepage
- Open `/demo`
- Test `/api/ai/chat`
- Test `/api/ai/embeddings`
- Verify Supabase-backed features


# Agentic Code Creator

Agentic Code Creator is an orchestrated Next.js studio for building, testing, and deploying React applications backed by multiple LLM providers (OpenAI, Anthropic, Google Gemini, OpenRouter, DeepSeek). It includes a live React preview, a prompt-driven blueprint generator, and an integrated command console that mirrors online CLIs such as Firebase, Google AI Studio, and bolt.new.

## ✨ Highlights

- Multi-provider LLM routing with a unified API surface
- React-aware generation with live preview powered by `react-live`
- Fusion CLI for command-style requests that return executable plans
- Tailwind-styled glassmorphism UI with provider badges and usage insights
- Ready for Vercel deployment with serverless route handlers

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy the example file and populate the keys you want to enable:

```bash
cp .env.local.example .env.local
```

| Provider   | Environment variable     |
| ---------- | ------------------------ |
| OpenAI     | `OPENAI_API_KEY`         |
| Anthropic  | `ANTHROPIC_API_KEY`      |
| Google AI  | `GEMINI_API_KEY`         |
| OpenRouter | `OPENROUTER_API_KEY`     |
| DeepSeek   | `DEEPSEEK_API_KEY`       |

> Supply any subset of keys. Missing keys surface friendly error messages in the UI.

### 3. Run locally

```bash
npm run dev
```

Visit `http://localhost:3000` to access the studio.

## 🧠 Architecture Overview

- **Next.js App Router** (`app/page.tsx`, `app/api/generate/route.ts`)
- **Tailwind CSS** for styling (`app/globals.css`, `tailwind.config.ts`)
- **LLM Integrations** inside `lib/server/generate.ts`
- **Client components** for prompts, previews, provider selection, and the Fusion CLI in `components/`

## 🧪 Testing the Flow

1. Pick a provider/model using the selector.
2. Adjust the system instructions or product brief.
3. Click **Generate React App** to synthesize code and stream it into the preview.
4. Use the Fusion CLI to run commands like `firebase deploy --only hosting` for enriched orchestration playbooks.

## 📦 Deployment

The project is optimized for Vercel. After building locally (`npm run build`), deploy with:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-69dd25e2
```

Ensure the required environment variables are configured in the Vercel dashboard or through `vercel env`.

## 📄 License

MIT © 2024 Agentic Code Creator

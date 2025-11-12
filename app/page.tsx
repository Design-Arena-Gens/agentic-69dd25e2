"use client";

import { useCallback, useMemo, useState } from "react";
import { SparklesIcon } from "@heroicons/react/24/outline";

import { ProviderSelect } from "@/components/provider-select";
import { PromptForm } from "@/components/prompt-form";
import { CodePreview } from "@/components/code-preview";
import { ProviderBadges } from "@/components/provider-badges";
import { CommandTerminal } from "@/components/command-terminal";
import { PROVIDERS, ProviderKey } from "@/lib/providers";

interface GenerationRecord {
  id: string;
  provider: ProviderKey;
  model: string;
  timestamp: number;
  summary: string;
}

function createId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2);
}

export default function Home() {
  const [provider, setProvider] = useState<ProviderKey>("openai");
  const [model, setModel] = useState(PROVIDERS.openai.models[0].id);
  const [code, setCode] = useState("");
  const [pending, setPending] = useState(false);
  const [cliPending, setCliPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [usage, setUsage] = useState<Record<string, unknown> | null>(null);
  const [history, setHistory] = useState<GenerationRecord[]>([]);

  const providerLabel = useMemo(() => PROVIDERS[provider].name, [provider]);

  const handleProviderChange = useCallback((next: ProviderKey, nextModel: string) => {
    setProvider(next);
    setModel(nextModel);
  }, []);

  const runGeneration = useCallback(
    async ({
      systemInstructions,
      prompt
    }: {
      systemInstructions: string;
      prompt: string;
    }) => {
      setPending(true);
      setError(null);
      try {
        const response = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            provider,
            model,
            systemInstructions,
            prompt: `${prompt}\n\nDeliver working React 18 with TypeScript code. Include hooks, state management, and responsive Tailwind layout.`
          })
        });

        const json = await response.json();
        if (!response.ok) {
          throw new Error(json.error ?? "Unknown generation error");
        }

        const output = json.result?.output ?? "";
        setCode(output);
        setUsage(json.result?.usage ?? null);
        setHistory((prev) => [
          {
            id: createId(),
            provider,
            model,
            timestamp: Date.now(),
            summary: output.slice(0, 120)
          },
          ...prev
        ]);
      } catch (err) {
        setError((err as Error).message ?? "Unable to generate code");
      } finally {
        setPending(false);
      }
    },
    [provider, model]
  );

  const executeCommand = useCallback(
    async (command: string) => {
      setCliPending(true);
      try {
        const response = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            provider,
            model,
            systemInstructions:
              "You are FuseBox CLI orchestrator. Interpret developer commands and respond with structured steps, shell snippets, API calls, and deployment guidance. Always include code blocks.",
            prompt: `Command: ${command}\n\nReturn a step-by-step execution plan, important environment variables, and follow-up React code updates when relevant.`
          })
        });

        const json = await response.json();
        if (!response.ok) {
          throw new Error(json.error ?? "CLI orchestration failed");
        }

        return json.result?.output ?? "No output";
      } finally {
        setCliPending(false);
      }
    },
    [provider, model]
  );

  return (
    <main className="flex min-h-screen flex-col gap-10 p-6 lg:p-12">
      <header className="glass flex flex-col gap-6 rounded-3xl p-8 shadow-2xl lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent-500/20 px-4 py-1 text-xs font-semibold text-accent-200">
            <SparklesIcon className="h-4 w-4" />
            Full-stack Agentic Studio
          </span>
          <h1 className="text-3xl font-semibold text-white md:text-4xl">
            Autopilot your React shipping pipeline.
          </h1>
          <p className="max-w-2xl text-sm text-slate-200 md:text-base">
            Generate production-grade React applications, wire them to Firebase,
            Google AI Studio, or Bolt.new blueprints, and test inside a live
            preview. Switch between OpenAI, Gemini, DeepSeek, Anthropic, or
            OpenRouter instantly.
          </p>
          <ProviderBadges active={provider} />
        </div>
        <div className="grid gap-4 rounded-2xl border border-white/10 bg-slate-950/50 p-6 text-xs text-slate-300">
          <div>
            <span className="text-white">Active Provider:</span>{" "}
            {providerLabel}
          </div>
          <div>
            <span className="text-white">Model:</span> {model}
          </div>
          <div className="space-x-3">
            <span className="text-white">Integrations:</span>
            <span>Firebase</span>
            <span>Google AI Studio</span>
            <span>bolt.new</span>
            <span>Vercel CLI</span>
          </div>
        </div>
      </header>

      <section className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr),minmax(0,0.9fr)]">
        <div className="flex flex-col gap-6">
          <ProviderSelect
            provider={provider}
            modelId={model}
            onChange={handleProviderChange}
          />
          <PromptForm pending={pending} onSubmit={runGeneration} />

          {error ? (
            <div className="glass rounded-2xl border border-rose-500/40 p-4 text-sm text-rose-200">
              {error}
            </div>
          ) : null}

          <div className="glass rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-white">
              Deployment Checklist
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-200">
              <li>1. Inspect React preview, adjust stateful logic if needed.</li>
              <li>2. Export generated code to your repo or bolt.new workspace.</li>
              <li>3. Configure Firebase/GCP credentials in `.env.local`.</li>
              <li>4. Ship to Vercel using the integrated CLI deploy command.</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <CodePreview code={code} />

          <div className="grid gap-4 md:grid-cols-2">
            <div className="glass flex flex-col gap-3 rounded-2xl p-4">
              <h3 className="text-sm font-semibold text-white">
                Token & Latency
              </h3>
              <pre className="h-32 overflow-auto rounded-xl bg-slate-950/70 p-3 text-xs text-slate-300">
                {usage
                  ? JSON.stringify(usage, null, 2)
                  : "Awaiting generation…"}
              </pre>
            </div>
            <div className="glass flex flex-col gap-3 rounded-2xl p-4">
              <h3 className="text-sm font-semibold text-white">
                Recent Builds
              </h3>
              <div className="space-y-2 text-xs text-slate-300">
                {history.length === 0
                  ? "No builds yet. Generate React app to populate history."
                  : history.slice(0, 4).map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl border border-white/5 bg-white/5 p-3"
                      >
                        <div className="flex items-center justify-between text-[11px] uppercase tracking-wide text-slate-400">
                          <span>{PROVIDERS[item.provider].name}</span>
                          <span>
                            {new Date(item.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                        <p className="mt-2 text-xs text-slate-200">
                          {item.summary}
                        </p>
                      </div>
                    ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr),minmax(0,0.9fr)]">
        <CommandTerminal pending={cliPending} onExecute={executeCommand} />

        <div className="glass flex flex-col gap-4 rounded-2xl p-6">
          <h3 className="text-sm font-semibold text-white">Integration Hub</h3>
          <p className="text-sm text-slate-200">
            Use the Fusion CLI to bootstrap Firebase hosting, push to bolt.new,
            scaffold Next.js routes, and orchestrate Google AI Studio workflows.
            Every command is enriched by the selected provider and responds with
            actionable code blocks and deployment-ready instructions.
          </p>
          <div className="grid gap-3 text-sm text-slate-200">
            <IntegrationCard
              title="Firebase Hosting"
              description="Provision hosting targets, configure rewrites, and deploy SSR functions using a single command."
              command="firebase deploy --only hosting"
            />
            <IntegrationCard
              title="Google AI Studio"
              description="Generate Studio workflows, configure safety settings, and sync prompts to Firestore."
              command="gcloud ai custom-models deploy --region=us-central1"
            />
            <IntegrationCard
              title="bolt.new"
              description="Spin up collaborative sandboxes seeded with generated React code and Supabase backends."
              command="bolt.new --template dashboard --stack nextjs-supabase"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

function IntegrationCard({
  title,
  description,
  command
}: {
  title: string;
  description: string;
  command: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold text-white">{title}</h4>
        <code className="rounded-lg bg-white/5 px-2 py-1 text-[11px] text-accent-200">
          {command}
        </code>
      </div>
      <p className="mt-2 text-xs text-slate-300">{description}</p>
    </div>
  );
}

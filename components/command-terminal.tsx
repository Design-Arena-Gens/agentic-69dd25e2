"use client";

import { useState } from "react";
import { PaperAirplaneIcon } from "@heroicons/react/24/outline";

interface CommandEntry {
  id: string;
  type: "user" | "system";
  content: string;
  status?: "pending" | "done" | "error";
}

interface CommandTerminalProps {
  pending: boolean;
  onExecute: (command: string) => Promise<string>;
}

const QUICK_COMMANDS = [
  "firebase deploy --only hosting",
  "bolt.new --template dashboard --stack nextjs-supabase",
  "gcloud ai custom-models deploy --region=us-central1",
  "vercel deploy --prod",
  "npx create-next-app@latest --ts"
];

function createId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2);
}

export function CommandTerminal({ pending, onExecute }: CommandTerminalProps) {
  const [history, setHistory] = useState<CommandEntry[]>([
    {
      id: createId(),
      type: "system",
      content:
        "Agentic CLI ready. Connect to Firebase, Google AI Studio, Bolt.new, DeepSeek, and more from a single orchestrator.",
      status: "done"
    }
  ]);
  const [input, setInput] = useState("");

  async function execute(command: string) {
    if (!command.trim()) return;
    const commandId = createId();
    setHistory((prev) => [
      ...prev,
      { id: commandId, type: "user", content: command, status: "pending" }
    ]);
    setInput("");

    try {
      const result = await onExecute(command);
      setHistory((prev) => [
        ...prev,
        {
          id: createId(),
          type: "system",
          content: result,
          status: "done"
        }
      ]);
    } catch (error) {
      setHistory((prev) => [
        ...prev,
        {
          id: createId(),
          type: "system",
          content: (error as Error).message ?? "Unknown CLI error",
          status: "error"
        }
      ]);
    }
  }

  return (
    <div className="glass flex h-full flex-col overflow-hidden rounded-2xl p-4 shadow-2xl">
      <div className="flex items-center justify-between px-2">
        <h3 className="text-sm font-semibold text-white">Fusion CLI</h3>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="rounded-full bg-emerald-400/20 px-2 py-1 text-emerald-300">
            LLM-Integrated
          </span>
          <span>firebase • bolt.new • Google AI</span>
        </div>
      </div>

      <div className="mt-4 flex-1 overflow-auto rounded-xl border border-white/10 bg-slate-950/60 p-4">
        <div className="space-y-3 font-mono text-xs text-slate-200">
          {history.map((entry) => (
            <div key={entry.id} className="flex items-start gap-2">
              <span className="select-none text-accent-400">
                {entry.type === "user" ? "❯" : "↳"}
              </span>
              <div className="flex-1 whitespace-pre-wrap">
                {entry.content}
                {entry.status === "pending" && (
                  <span className="ml-2 animate-pulse text-slate-400">…</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <form
        className="mt-4 flex items-center gap-3 rounded-xl border border-white/10 bg-slate-950/80 px-3 py-2"
        onSubmit={async (event) => {
          event.preventDefault();
          await execute(input);
        }}
      >
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Type commands like `firebase init hosting` or `bolt.new --scaffold`"
          className="flex-1 bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
          disabled={pending}
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-accent-500/80 p-2 text-white transition hover:bg-accent-500 disabled:opacity-50"
        >
          <PaperAirplaneIcon className="h-5 w-5" />
        </button>
      </form>

      <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-400">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            onClick={() => execute(cmd)}
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-white/80 transition hover:border-accent-400 hover:text-white"
            type="button"
            disabled={pending}
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}

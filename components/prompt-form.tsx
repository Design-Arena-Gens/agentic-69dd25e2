"use client";

import { useForm } from "react-hook-form";
import { useMemo } from "react";

interface PromptFormValues {
  systemInstructions: string;
  prompt: string;
}

interface PromptFormProps {
  pending: boolean;
  onSubmit: (values: PromptFormValues) => void;
}

export function PromptForm({ pending, onSubmit }: PromptFormProps) {
  const defaultPrompt = useMemo(
    () =>
      `Build a production-ready React component for a data-rich dashboard with interactive controls and code-splitting. Include Tailwind styling and instructions for integration.`,
    []
  );

  const defaultSystemPrompt = useMemo(
    () =>
      `You are FuseBox, an elite full-stack engineer. Generate idiomatic React (with TypeScript) that is deployment-ready. Prioritize componentization, accessibility, and responsive design. Always output only code blocks unless explicitly told otherwise. When creating files, provide file headers as comments.`,
    []
  );

  const { register, handleSubmit, reset, formState } = useForm<PromptFormValues>(
    {
      defaultValues: {
        systemInstructions: defaultSystemPrompt,
        prompt: defaultPrompt
      }
    }
  );

  const submit = handleSubmit((values) => {
    onSubmit(values);
  });

  return (
    <form
      onSubmit={submit}
      className="glass flex flex-col gap-4 rounded-2xl p-6 shadow-2xl"
    >
      <div>
        <label className="text-xs uppercase tracking-wide text-slate-300">
          System Instructions
        </label>
        <textarea
          className="glass mt-2 w-full rounded-xl border border-white/10 bg-slate-950/40 p-3 text-sm leading-relaxed text-slate-100 shadow-inner outline-none transition focus:border-accent-400/60 focus:ring-2 focus:ring-accent-500/30"
          rows={4}
          {...register("systemInstructions")}
        />
      </div>

      <div>
        <label className="text-xs uppercase tracking-wide text-slate-300">
          Product Brief
        </label>
        <textarea
          className="glass mt-2 w-full rounded-xl border border-white/10 bg-slate-950/40 p-3 text-sm leading-relaxed text-slate-100 shadow-inner outline-none transition focus:border-accent-400/60 focus:ring-2 focus:ring-accent-500/30"
          rows={6}
          {...register("prompt", { required: true })}
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center gap-2 rounded-xl bg-accent-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-accent-500/30 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "Synthesizing…" : "Generate React App"}
        </button>
        <button
          type="button"
          onClick={() => reset()}
          disabled={pending || formState.isSubmitting}
          className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2 text-sm font-semibold text-white/80 transition hover:border-white/50 hover:text-white"
        >
          Reset
        </button>
        <p className="text-xs text-slate-400">
          Target app must be React. Generation queue starts after hitting
          “Generate React App”.
        </p>
      </div>
    </form>
  );
}

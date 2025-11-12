"use client";

import { LiveEditor, LiveError, LivePreview, LiveProvider } from "react-live";
import { useMemo } from "react";
import * as React from "react";

const scope = {
  React,
  useState: React.useState,
  useEffect: React.useEffect,
  Fragment: React.Fragment
};

interface CodePreviewProps {
  code: string;
}

export function CodePreview({ code }: CodePreviewProps) {
  const sanitized = useMemo(() => {
    if (!code) {
      return `() => <div className="text-slate-400">Awaiting generation…</div>`;
    }

    // naive cleanup of markdown fences
    const cleaned = code
      .replace(/```(?:tsx|jsx|typescript|javascript)?/gi, "")
      .trim();

    return cleaned;
  }, [code]);

  return (
    <div className="glass grid gap-4 rounded-2xl p-6 shadow-2xl lg:grid-cols-2">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-white">
            React Live Preview
          </h3>
          <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
            Hot Reloaded
          </span>
        </div>
        <div className="relative h-[320px] overflow-hidden rounded-xl border border-white/10 bg-slate-950/40">
          <LiveProvider code={sanitized} scope={scope} noInline>
            <div className="absolute inset-0 overflow-auto p-6">
              <LivePreview />
            </div>
            <LiveError className="absolute bottom-0 left-0 right-0 max-h-36 overflow-auto bg-rose-900/80 p-3 text-xs text-rose-100" />
          </LiveProvider>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-semibold text-white">Generated Source</h3>
        <div className="relative h-[320px] overflow-hidden rounded-xl border border-white/10 bg-slate-950/80">
          <LiveProvider code={sanitized} scope={scope} noInline>
            <LiveEditor
              disabled
              className="!font-mono text-xs leading-relaxed text-slate-100"
              style={{
                fontFamily: "var(--font-mono)",
                background: "transparent",
                padding: "1.5rem",
                overflow: "auto",
                height: "100%"
              }}
            />
          </LiveProvider>
        </div>
      </div>
    </div>
  );
}

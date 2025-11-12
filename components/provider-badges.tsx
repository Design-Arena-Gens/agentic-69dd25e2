import Link from "next/link";

import { PROVIDERS, ProviderKey } from "@/lib/providers";

export function ProviderBadges({ active }: { active: ProviderKey }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
      {(Object.entries(PROVIDERS) as [ProviderKey, (typeof PROVIDERS)[ProviderKey]][]).map(
        ([key, config]) => (
          <Link
            key={key}
            href={config.docsUrl}
            target="_blank"
            className={`rounded-full border px-3 py-1 font-semibold transition ${
              key === active
                ? "border-accent-400 bg-accent-500/10 text-white"
                : "border-white/10 bg-white/5 hover:border-accent-400/70 hover:text-white"
            }`}
          >
            {config.name}
          </Link>
        )
      )}
    </div>
  );
}

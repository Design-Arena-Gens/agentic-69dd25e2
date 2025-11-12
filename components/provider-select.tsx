"use client";

import { Listbox, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { CheckIcon, ChevronUpDownIcon } from "@heroicons/react/24/outline";

import { PROVIDERS, ProviderKey, ProviderModel } from "@/lib/providers";

interface ProviderSelectProps {
  provider: ProviderKey;
  modelId: string;
  onChange: (provider: ProviderKey, modelId: string) => void;
}

export function ProviderSelect({
  provider,
  modelId,
  onChange
}: ProviderSelectProps) {
  const providerConfig = PROVIDERS[provider];
  const models = providerConfig.models;
  const selectedModel =
    models.find((model) => model.id === modelId) ?? models[0] ?? models[0];

  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs uppercase tracking-wide text-slate-300">
        Provider & Model
      </label>
      <div className="grid gap-2 lg:grid-cols-[200px,1fr]">
        <Listbox
          value={provider}
          onChange={(value) => onChange(value, PROVIDERS[value].models[0].id)}
        >
          <div className="relative">
            <Listbox.Button className="glass relative w-full cursor-pointer rounded-lg py-2 pl-3 pr-10 text-left text-sm shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400">
              <span className="block truncate font-medium">
                {providerConfig.name}
              </span>
              <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                <ChevronUpDownIcon className="h-5 w-5 text-slate-200" />
              </span>
            </Listbox.Button>
            <Transition
              as={Fragment}
              leave="transition ease-in duration-100"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <Listbox.Options className="glass absolute mt-1 max-h-60 w-full overflow-auto rounded-md py-1 text-sm shadow-lg focus:outline-none">
                {(Object.keys(PROVIDERS) as ProviderKey[]).map((key) => (
                  <Listbox.Option
                    key={key}
                    className={({ active }) =>
                      `relative cursor-pointer select-none py-2 pl-10 pr-4 ${
                        active ? "bg-accent-500/10 text-white" : "text-slate-200"
                      }`
                    }
                    value={key}
                  >
                    {({ selected }) => (
                      <>
                        <span
                          className={`block truncate ${
                            selected ? "font-semibold" : "font-medium"
                          }`}
                        >
                          {PROVIDERS[key].name}
                        </span>
                        {selected ? (
                          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-accent-400">
                            <CheckIcon className="h-5 w-5" />
                          </span>
                        ) : null}
                      </>
                    )}
                  </Listbox.Option>
                ))}
              </Listbox.Options>
            </Transition>
          </div>
        </Listbox>

        <ModelSelect
          modelId={selectedModel.id}
          models={models}
          onChange={(value) => onChange(provider, value)}
        />
      </div>
    </div>
  );
}

interface ModelSelectProps {
  modelId: string;
  models: ProviderModel[];
  onChange: (modelId: string) => void;
}

function ModelSelect({ modelId, models, onChange }: ModelSelectProps) {
  return (
    <Listbox value={modelId} onChange={onChange}>
      <div className="relative">
        <Listbox.Button className="glass relative w-full cursor-pointer rounded-lg py-2 pl-3 pr-10 text-left text-sm shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400">
          <span className="block truncate font-medium">
            {models.find((model) => model.id === modelId)?.label ??
              models[0]?.label}
          </span>
          <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
            <ChevronUpDownIcon className="h-5 w-5 text-slate-200" />
          </span>
        </Listbox.Button>
        <Transition
          as={Fragment}
          leave="transition ease-in duration-100"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <Listbox.Options className="glass absolute mt-1 max-h-60 w-full overflow-auto rounded-md py-1 text-sm shadow-lg focus:outline-none">
            {models.map((model) => (
              <Listbox.Option
                key={model.id}
                className={({ active }) =>
                  `relative cursor-pointer select-none py-2 pl-10 pr-4 ${
                    active ? "bg-accent-500/10 text-white" : "text-slate-200"
                  }`
                }
                value={model.id}
              >
                {({ selected }) => (
                  <>
                    <span
                      className={`block truncate ${
                        selected ? "font-semibold" : "font-medium"
                      }`}
                    >
                      {model.label}
                    </span>
                    <span className="text-xs text-slate-300">{model.id}</span>
                    {selected ? (
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-accent-400">
                        <CheckIcon className="h-5 w-5" />
                      </span>
                    ) : null}
                  </>
                )}
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </Transition>
      </div>
    </Listbox>
  );
}

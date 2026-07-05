"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDownIcon, CheckIcon } from "@/components/icons/Icons";
import { availableModels } from "@/lib/mock-data";

export function ModelSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedId, setSelectedId] = useState("gpt-5.5");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selected = availableModels.find((m) => m.id === selectedId) ?? availableModels[0];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-zinc-300 transition-all duration-200 hover:bg-zinc-800/60 hover:text-zinc-100"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <span>{selected.name}</span>
        <ChevronDownIcon
          className={`h-4 w-4 text-zinc-500 transition-transform duration-200 group-hover:text-zinc-400 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full z-50 mt-1 w-64 overflow-hidden rounded-xl border border-zinc-700/50 bg-zinc-900 shadow-xl shadow-black/40">
          <ul role="listbox" className="py-1">
            {availableModels.map((model) => (
              <li key={model.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={model.id === selectedId}
                  onClick={() => {
                    setSelectedId(model.id);
                    setIsOpen(false);
                  }}
                  className="flex w-full items-center justify-between px-3 py-2.5 text-left transition-colors hover:bg-zinc-800"
                >
                  <div>
                    <p className="text-sm font-medium text-zinc-200">{model.name}</p>
                    <p className="text-xs text-zinc-500">{model.description}</p>
                  </div>
                  {model.id === selectedId && (
                    <CheckIcon className="h-4 w-4 shrink-0 text-violet-400" />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

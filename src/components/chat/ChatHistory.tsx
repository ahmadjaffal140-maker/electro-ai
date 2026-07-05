"use client";

import { MessageIcon } from "@/components/icons/Icons";
import type { ChatHistoryItem } from "@/lib/mock-data";

interface ChatHistoryProps {
  items: ChatHistoryItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
}

export function ChatHistory({ items, activeId, onSelect }: ChatHistoryProps) {
  const grouped = items.reduce<Record<string, ChatHistoryItem[]>>((acc, item) => {
    if (!acc[item.updatedAt]) acc[item.updatedAt] = [];
    acc[item.updatedAt].push(item);
    return acc;
  }, {});

  return (
    <div className="flex-1 overflow-y-auto px-2 py-1 scrollbar-thin">
      {Object.entries(grouped).map(([date, groupItems]) => (
        <div key={date} className="mb-3">
          <p className="mb-1.5 px-2 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
            {date}
          </p>
          <ul className="space-y-0.5">
            {groupItems.map((item) => {
              const isActive = item.id === activeId;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelect?.(item.id)}
                    className={`group flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-all duration-200 ${
                      isActive
                        ? "bg-zinc-800 text-zinc-100 shadow-sm"
                        : "text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-200"
                    }`}
                  >
                    <MessageIcon
                      className={`h-4 w-4 shrink-0 transition-colors ${
                        isActive ? "text-violet-400" : "text-zinc-600 group-hover:text-zinc-400"
                      }`}
                    />
                    <span className="truncate">{item.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

"use client";

import { PlusIcon } from "@/components/icons/Icons";

interface NewChatButtonProps {
  onClick?: () => void;
}

export function NewChatButton({ onClick }: NewChatButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex w-full items-center gap-3 rounded-xl border border-zinc-700/50 bg-zinc-800/40 px-3 py-2.5 text-sm font-medium text-zinc-200 shadow-sm transition-all duration-200 hover:border-zinc-600 hover:bg-zinc-800/80 hover:shadow-md active:scale-[0.98]"
    >
      <PlusIcon className="h-4 w-4 text-zinc-400 transition-colors group-hover:text-zinc-200" />
      New Chat
    </button>
  );
}

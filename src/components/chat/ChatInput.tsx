"use client";

import { useState, useRef, useCallback } from "react";
import { PaperclipIcon, SendIcon } from "@/components/icons/Icons";

interface ChatInputProps {
  onSend?: (message: string) => void;
}

export function ChatInput({ onSend }: ChatInputProps) {
  const [message, setMessage] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const adjustHeight = useCallback(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
  }, []);

  const handleSend = () => {
    const trimmed = message.trim();
    if (!trimmed) return;
    onSend?.(trimmed);
    setMessage("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const canSend = message.trim().length > 0;

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-6 pt-2">
      <div className="relative flex items-end gap-2 rounded-2xl border border-zinc-700/50 bg-zinc-900/80 p-2 shadow-lg shadow-black/20 backdrop-blur-sm transition-all duration-200 focus-within:border-zinc-600 focus-within:shadow-xl focus-within:shadow-violet-500/5">
        <button
          type="button"
          className="mb-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-zinc-500 transition-all duration-200 hover:bg-zinc-800 hover:text-zinc-300"
          aria-label="Attach file"
        >
          <PaperclipIcon className="h-5 w-5" />
        </button>

        <textarea
          ref={textareaRef}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            adjustHeight();
          }}
          onKeyDown={handleKeyDown}
          placeholder="Message Electro AI..."
          rows={1}
          className="max-h-[200px] min-h-[24px] flex-1 resize-none bg-transparent py-2 text-sm leading-6 text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
        />

        <button
          type="button"
          onClick={handleSend}
          disabled={!canSend}
          className={`mb-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all duration-200 ${
            canSend
              ? "bg-violet-600 text-white shadow-md shadow-violet-500/25 hover:bg-violet-500 active:scale-95"
              : "bg-zinc-800 text-zinc-600 cursor-not-allowed"
          }`}
          aria-label="Send message"
        >
          <SendIcon className="h-4 w-4" />
        </button>
      </div>

      <p className="mt-2 text-center text-xs text-zinc-600">
        Electro AI can make mistakes. Consider verifying important information.
      </p>
    </div>
  );
}

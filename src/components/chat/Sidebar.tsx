"use client";

import { useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/icons/Icons";
import { Logo } from "./Logo";
import { NewChatButton } from "./NewChatButton";
import { ChatHistory } from "./ChatHistory";
import { UserProfile } from "./UserProfile";
import type { ChatHistoryItem, UserProfile as UserProfileType } from "@/lib/mock-data";

interface SidebarProps {
  chatHistory: ChatHistoryItem[];
  user: UserProfileType;
}

export function Sidebar({ chatHistory, user }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeChatId, setActiveChatId] = useState<string | undefined>();

  const handleNewChat = () => {
    setActiveChatId(undefined);
    setIsOpen(false);
  };

  const sidebarContent = (
    <>
      <div className="flex items-center justify-between px-3 py-4">
        <Logo />
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-200 lg:hidden"
          aria-label="Close sidebar"
        >
          <CloseIcon className="h-5 w-5" />
        </button>
      </div>

      <div className="px-3 pb-3">
        <NewChatButton onClick={handleNewChat} />
      </div>

      <ChatHistory
        items={chatHistory}
        activeId={activeChatId}
        onSelect={(id) => {
          setActiveChatId(id);
          setIsOpen(false);
        }}
      />

      <div className="border-t border-zinc-800/80 p-2">
        <UserProfile user={user} />
      </div>
    </>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed left-4 top-4 z-40 rounded-xl border border-zinc-700/50 bg-zinc-900/90 p-2 text-zinc-400 shadow-lg backdrop-blur-sm transition-all hover:border-zinc-600 hover:text-zinc-200 lg:hidden"
        aria-label="Open sidebar"
      >
        <MenuIcon className="h-5 w-5" />
      </button>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-zinc-800/80 bg-zinc-950 transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {sidebarContent}
      </aside>
    </>
  );
}

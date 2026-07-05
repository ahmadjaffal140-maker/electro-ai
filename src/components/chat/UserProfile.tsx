"use client";

import type { UserProfile as UserProfileType } from "@/lib/mock-data";

interface UserProfileProps {
  user: UserProfileType;
}

export function UserProfile({ user }: UserProfileProps) {
  return (
    <button
      type="button"
      className="group flex w-full items-center gap-3 rounded-xl p-2.5 transition-all duration-200 hover:bg-zinc-800/60"
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-xs font-semibold text-white shadow-md">
        {user.initials}
      </div>
      <div className="min-w-0 flex-1 text-left">
        <p className="truncate text-sm font-medium text-zinc-200">{user.name}</p>
        <p className="truncate text-xs text-zinc-500">{user.email}</p>
      </div>
    </button>
  );
}

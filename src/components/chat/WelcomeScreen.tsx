"use client";

import { ChatInput } from "./ChatInput";

export function WelcomeScreen() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex flex-1 flex-col items-center justify-center px-4">
        <h1 className="mb-2 text-center text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
          What would you like to build today?
        </h1>
        <p className="mb-10 max-w-md text-center text-sm text-zinc-500">
          Describe your idea and Electro AI will help you bring it to life.
        </p>
      </div>
      <ChatInput />
    </div>
  );
}

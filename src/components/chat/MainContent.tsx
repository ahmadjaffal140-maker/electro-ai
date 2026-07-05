import { ModelSelector } from "./ModelSelector";
import { WelcomeScreen } from "./WelcomeScreen";

export function MainContent() {
  return (
    <main className="flex min-w-0 flex-1 flex-col bg-zinc-950">
      <header className="flex h-14 shrink-0 items-center border-b border-zinc-800/60 px-4 lg:px-6">
        <ModelSelector />
      </header>
      <WelcomeScreen />
    </main>
  );
}

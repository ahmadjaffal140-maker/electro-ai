import { SparklesIcon } from "@/components/icons/Icons";

export function Logo() {
  return (
    <div className="flex items-center gap-2.5 px-1">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg shadow-violet-500/20">
        <SparklesIcon className="h-4 w-4 text-white" />
      </div>
      <span className="text-base font-semibold tracking-tight text-zinc-100">
        Electro AI
      </span>
    </div>
  );
}

export function WelcomeMessage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 pb-8">
      <h1 className="max-w-2xl text-center text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl md:text-[2.75rem] md:leading-tight">
        What would you like to build today?
      </h1>
      <p className="mt-3 max-w-md text-center text-sm text-zinc-500 sm:text-base">
        Describe your idea and Electro AI will help you bring it to life.
      </p>
    </div>
  );
}
